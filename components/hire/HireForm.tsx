"use client";

import {
  useActionState,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
} from "react";

import { sendEnquiry } from "@/app/hire/actions";
import {
  HIRE_FIELDS,
  validateHireFields,
  type HireErrors,
  type HireField,
  type HireFields,
  type HireState,
} from "@/lib/hire";
import { CONTACT_EMAIL } from "@/lib/site";

const EMPTY: HireFields = {
  name: "",
  company: "",
  need: "",
  timeline: "",
  budget: "",
  email: "",
  message: "",
};

const fieldId = (field: HireField) => `hire-${field}`;
const errorId = (field: HireField) => `hire-${field}-error`;

/*
  Hints read as grey sans print on a form, set apart from the red answers.
  The blanks draw theirs as an overlay (see Blank) so they can sit clear of
  the line; the note uses its real placeholder, styled the same, with a line height
  ~0.3em (of the sentence) shorter than the note's so it rides ~0.15em higher.
*/
const HINT_SIZE = "0.75em";
const hintClass = "font-degular font-light tracking-normal text-[#f5f1ea]/60";
const placeholderClass = `placeholder:font-degular placeholder:text-[0.75em] placeholder:font-light placeholder:tracking-normal placeholder:text-[#f5f1ea]/60`;

/*
  The rule colour and thickness, shared by the blanks and the note. Answers are
  set in ivory, like the rest of the letter.
*/
const lineClass =
  "bg-transparent bg-no-repeat [--line-w:1px] [--line:rgb(245_241_234/0.85)] hover:[--line:rgb(245_241_234)] focus:[--line-w:2px] focus:[--line:var(--brand-red)] aria-invalid:[--line-w:2px] aria-invalid:[--line:var(--brand-red)]";

/*
  The underline is a background rather than a border, so thickening it on
  focus or error never nudges the text, and it can sit just under the
  baseline, where a handwritten line would be, instead of at the bottom of
  the input's box (below the descenders). These are distances up from the
  bottom of each box to the rule, measured for Ivy Ora so the rule lands
  ~0.08em under the baseline: a blank's box (leading-[1.25]) ends 0.22em under
  its baseline, the note's (leading-[2em]) 0.6em under its last line's.
*/
const BLANK_BOTTOM_TO_LINE = "0.14em";
// Space between the line and the bottom of a blank's hint (its box, which
// runs a little past the hint's baseline).
const HINT_GAP = "0.1em";
// How far in from the start of the line the hint (and then the answer)
// begins, so the line visibly starts first.
const HINT_INSET = "0.4em";
const NOTE_BOTTOM_TO_LINE = "0.52em";

const NOTE_HINT = "tell me a little more about the project, if you like.";

/*
  When the browser fills a blank from saved details it paints its own
  highlight (Chrome: a light-blue fill, dark text and no background image).
  The long background-color transition keeps that fill from ever showing, the
  text-fill colour keeps the answer ivory, and the blank's rule is its own
  element (see Blank) so it survives the browser dropping background images.
*/
const autofillClass =
  "autofill:[-webkit-text-fill-color:var(--color-brand-ivory)] autofill:[transition:background-color_99999s_ease-in-out_0s]";

const blankClass = `peer font-ivy-ora relative z-10 min-w-0 appearance-none rounded-none bg-transparent p-0 leading-[1.25] font-light text-brand-ivory caret-brand-red outline-none ${autofillClass}`;

// The blank's rule, styled from the input beside it (peer-*). Required
// blanks get a 2px rule (optional ones 1px) so they stand out quietly; on
// focus or error every rule is 2px and red.
const blankLineClass =
  "pointer-events-none absolute inset-x-0 z-0 h-(--line-w) bg-(--line) [--line-w:1px] peer-required:[--line-w:2px] [--line:rgb(245_241_234/0.85)] peer-hover:[--line:rgb(245_241_234)] peer-focus:[--line-w:2px] peer-focus:[--line:var(--brand-red)] peer-aria-invalid:[--line-w:2px] peer-aria-invalid:[--line:var(--brand-red)]";

/*
  The note draws its underline as a background rather than blankClass's inset
  shadow, so that while it's a single line the rule can start where its text
  does (after "One more thing:") instead of at the left edge. Same colours and
  thicknesses as the other blanks, via --line and --line-w.
*/
const noteClass = `font-ivy-ora min-w-0 appearance-none rounded-none p-0 font-light text-brand-ivory caret-brand-red outline-none ${lineClass}`;

type BlankProps = {
  field: HireField;
  label: string;
  value: string;
  error?: string;
  onChange: (field: HireField, value: string) => void;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "id" | "name"
>;

/**
 * One blank in the sentence. Two invisible, zero-height copies share the
 * input's grid cell and set its width: one of the hint (at the hint's size)
 * and one of the answer. The blank is as long as its hint plus an inset each
 * side, and only grows once an answer outruns that. The hint is an overlay
 * rather than the input's placeholder, which the browser pins to the text's
 * baseline: as an overlay it can sit a little above the line.
 * `max-w-full` stops a long answer pushing past the edge on a phone; past
 * that point the input scrolls. The input comes first in the cell so the grid
 * takes its baseline from the input's text, which lines it up with the
 * sentence.
 */
function Blank({
  field,
  label,
  value,
  error,
  onChange,
  placeholder,
  ...rest
}: BlankProps) {
  return (
    <span className="relative inline-grid max-w-full grid-cols-[minmax(0,auto)] align-baseline">
      <label htmlFor={fieldId(field)} className="sr-only">
        {label}
      </label>
      <input
        id={fieldId(field)}
        name={field}
        value={value}
        // Without this the input brings its default ~20-character width to the
        // grid cell, and every blank would be at least that wide.
        size={1}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(field, event.target.value)
        }
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId(field) : undefined}
        className={`${blankClass} col-start-1 row-start-1 w-full`}
        style={{ paddingLeft: HINT_INSET }}
        {...rest}
      />
      <span
        aria-hidden="true"
        className={blankLineClass}
        style={{ bottom: BLANK_BOTTOM_TO_LINE }}
      />
      {/* The inset is in the sentence's em; the hint copy is set at the
          hint's size, so it's scaled back up to add the same width. */}
      <span
        aria-hidden="true"
        className={`${hintClass} invisible col-start-1 row-start-1 h-0 overflow-hidden whitespace-pre`}
        style={{
          fontSize: HINT_SIZE,
          paddingInline: `calc(${HINT_INSET} / 0.75)`,
        }}
      >
        {placeholder}
      </span>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 h-0 overflow-hidden font-light whitespace-pre"
        style={{ paddingLeft: HINT_INSET, paddingRight: "0.12em" }}
      >
        {value}
      </span>
      {!value && placeholder && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-20"
          style={{
            left: HINT_INSET,
            bottom: `calc(${BLANK_BOTTOM_TO_LINE} + ${HINT_GAP})`,
          }}
        >
          <span
            className={`${hintClass} block leading-none whitespace-pre`}
            style={{ fontSize: HINT_SIZE }}
          >
            {placeholder}
          </span>
        </span>
      )}
    </span>
  );
}

/**
 * The /hire enquiry, written as a letter: the visitor fills the blanks in a
 * sentence addressed to Riti. Only name, what they need and email are
 * required. Checks run in the browser first (so mistakes show without a round
 * trip) and again in the server action.
 */
export default function HireForm() {
  const [values, setValues] = useState<HireFields>(EMPTY);
  const [errors, setErrors] = useState<HireErrors>({});
  const successRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const sentenceRef = useRef<HTMLParagraphElement>(null);
  const sentenceEndRef = useRef<HTMLSpanElement>(null);
  // How far "One more thing:" runs into its line, so the note can pick up
  // right after it. null means there's no room and the note takes a new line.
  const [noteIndent, setNoteIndent] = useState<number | null>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  // Whether the note (or its placeholder) has wrapped past its first line.
  const [noteWrapped, setNoteWrapped] = useState(false);
  // How long the note's rule is while it's one line: its hint's width, or the
  // answer's once that's longer, matching the blanks. Measured from the two
  // hidden copies below, since a textarea has no intrinsic text width.
  const [noteLine, setNoteLine] = useState<number | null>(null);
  const noteHintRef = useRef<HTMLSpanElement>(null);
  const noteValueRef = useRef<HTMLSpanElement>(null);

  // Wrapping the action lets the server's field errors land in the same
  // `errors` state the browser checks fill, so both show the same way.
  const [state, formAction, pending] = useActionState(
    async (previous: HireState, formData: FormData) => {
      const result = await sendEnquiry(previous, formData);

      if (result.status === "error") setErrors(result.fieldErrors ?? {});

      return result;
    },
    { status: "idle" } as HireState,
  );

  // The blanks above grow as they're filled, which moves where the sentence
  // ends, so this re-measures on every change as well as on resize.
  useLayoutEffect(() => {
    const sentence = sentenceRef.current;
    const end = sentenceEndRef.current;

    if (!sentence || !end) return;

    // offsetLeft (the sentence is the offset parent) ignores the reveal
    // animation's transform, which getBoundingClientRect would pick up.
    const measure = () => {
      const offset = end.offsetLeft;
      const fontSize = parseFloat(getComputedStyle(sentence).fontSize);

      const hint = noteHintRef.current;

      // Start the note beside "One more thing:" only if its whole hint fits
      // there (after the 0.3em gap). Otherwise, as on a phone, it takes a line
      // of its own rather than breaking awkwardly under the sentence.
      const room = sentence.clientWidth - offset - fontSize * 0.3;
      setNoteIndent(hint && room >= hint.offsetWidth ? offset : null);

      const note = noteRef.current;

      if (note) {
        const lineHeight = parseFloat(getComputedStyle(note).lineHeight);
        setNoteWrapped(note.clientHeight > lineHeight * 1.5);
      }

      const answer = noteValueRef.current;

      if (hint && answer)
        setNoteLine(Math.max(hint.offsetWidth, answer.offsetWidth));
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(sentence);

    // Ivy Ora arrives from Adobe Fonts after first paint and sets narrower
    // than the fallback, which moves the sentence's end without a resize.
    document.fonts.ready.then(measure);
    document.fonts.addEventListener("loadingdone", measure);

    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
    // noteIndent: moving the note changes whether it wraps, so measure again.
  }, [values, state.status, noteIndent]);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error" && !state.fieldErrors)
      summaryRef.current?.focus();
  }, [state]);

  const update = (field: HireField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    // Clear a message as soon as its blank is touched again.
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (pending) {
      event.preventDefault();
      return;
    }

    const found = validateHireFields(values);

    if (Object.keys(found).length === 0) return;

    event.preventDefault();
    setErrors(found);

    const first = HIRE_FIELDS.find((field) => found[field]);

    if (first) document.getElementById(fieldId(first))?.focus();
  };

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="outline-none"
      >
        <p className="font-ivy-ora text-[clamp(1.15rem,1.9vw,1.75rem)] leading-[1.35] font-light">
          Thank you{state.name ? `, ${state.name}` : ""}. It’s on its way to me,
          and I’ll reply shortly.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 border-b border-[#f5f1ea]/30 pb-0.5 text-[0.8rem] font-medium tracking-[0.18em] text-[#f5f1ea]/70 uppercase transition-colors duration-200 hover:border-[#f5f1ea] hover:text-[#f5f1ea] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-red)]"
        >
          Write another
        </button>
      </div>
    );
  }

  const errorList = HIRE_FIELDS.filter((field) => errors[field]);
  const failure =
    state.status === "error" && !state.fieldErrors ? state.message : null;
  const blank = { onChange: update };

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      aria-describedby="hire-required-note"
    >
      {/*
        The sentence. Every blank has a real (visually hidden) label, so a
        screen reader announces "Your name, edit text" rather than just the
        placeholder. `text-pretty` keeps the ragged edge even as blanks grow.
        The note below is pulled up onto the last line, under this paragraph,
        so the paragraph lets clicks through to it and only its inputs take them.
      */}
      <p
        ref={sentenceRef}
        className="font-ivy-ora pointer-events-none relative text-[clamp(1.15rem,1.9vw,1.75rem)] leading-[2] font-light text-pretty italic [&_input]:pointer-events-auto"
      >
        Hi Riti,
        <br />
        My name is{" "}
        <Blank
          {...blank}
          field="name"
          label="Your name (required)"
          placeholder="your name"
          autoComplete="name"
          required
          value={values.name}
          error={errors.name}
        />{" "}
        and you can reach me at{" "}
        <Blank
          {...blank}
          field="email"
          label="Your email address (required)"
          placeholder="your email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={values.email}
          error={errors.email}
        />
        .
        <br />
        I’m looking for help with{" "}
        <Blank
          {...blank}
          field="need"
          label="What you need help with (required)"
          placeholder="a brand identity, a campaign…"
          required
          value={values.need}
          error={errors.need}
        />{" "}
        for{" "}
        <Blank
          {...blank}
          field="company"
          label="Company or project (optional)"
          placeholder="company or project"
          autoComplete="organization"
          value={values.company}
          error={errors.company}
        />
        .
        <br />
        Ideally by{" "}
        <Blank
          {...blank}
          field="timeline"
          label="Timeline (optional)"
          placeholder="when"
          value={values.timeline}
          error={errors.timeline}
        />
        , with a budget of around{" "}
        <Blank
          {...blank}
          field="budget"
          label="Budget (optional)"
          placeholder="a rough figure"
          value={values.budget}
          error={errors.budget}
        />
        .
        <br />
        One more thing:
        <span ref={sentenceEndRef} aria-hidden="true" />
      </p>

      {/* The open-ended note carries on from "One more thing:": it's pulled up
          onto the sentence's last line and its first line is indented past
          the text, then it grows downwards (`field-sizing: content`; `rows`
          is the floor where that isn't supported). */}
      <label htmlFor={fieldId("message")} className="sr-only">
        Anything else you’d like to tell me (optional)
      </label>
      <textarea
        id={fieldId("message")}
        name="message"
        ref={noteRef}
        rows={2}
        style={{
          backgroundImage: "linear-gradient(var(--line), var(--line))",
          // One line: the rule starts where the note does and is as long as
          // its hint (or answer). Wrapped: it runs the full width under the
          // last line.
          backgroundSize:
            noteWrapped || noteLine === null
              ? "100% var(--line-w)"
              : `${noteLine}px var(--line-w)`,
          backgroundPosition: `${noteIndent === null || noteWrapped ? "0px" : `calc(${noteIndent}px + 0.3em)`} calc(100% - ${NOTE_BOTTOM_TO_LINE})`,
          ...(noteIndent === null
            ? { textIndent: HINT_INSET }
            : {
                marginTop: "-1lh",
                textIndent: `calc(${noteIndent}px + 0.3em + ${HINT_INSET})`,
              }),
        }}
        value={values.message}
        onChange={(event) => update("message", event.target.value)}
        placeholder={NOTE_HINT}
        className={`${noteClass} ${placeholderClass} placeholder:leading-[2.27em] mt-2 block italic [field-sizing:content] w-full resize-none text-[clamp(1.15rem,1.9vw,1.75rem)] leading-[2em]`}
      />
      {/* Hidden copies of the note's hint and answer, set like them, for
          measuring how long its rule should be. */}
      <span
        aria-hidden="true"
        className="font-ivy-ora pointer-events-none invisible absolute h-0 w-0 overflow-hidden text-[clamp(1.15rem,1.9vw,1.75rem)] font-light italic"
      >
        <span
          ref={noteHintRef}
          className={`${hintClass} inline-block whitespace-pre`}
          style={{
            fontSize: HINT_SIZE,
            paddingInline: `calc(${HINT_INSET} / 0.75)`,
          }}
        >
          {NOTE_HINT}
        </span>
        <span
          ref={noteValueRef}
          className="inline-block whitespace-pre"
          style={{ paddingLeft: HINT_INSET, paddingRight: "0.12em" }}
        >
          {values.message}
        </span>
      </span>

      {/* Bots fill in every field they find; people never see this one. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="hire-website">Leave this empty</label>
        <input
          id="hire-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {/* Errors: each message is linked to its blank (aria-describedby) and
          doubles as a link back to it. */}
      <div
        ref={summaryRef}
        tabIndex={-1}
        aria-live="polite"
        className="mt-8 outline-none"
      >
        {errorList.length > 0 && (
          <ul className="text-brand-red space-y-1.5 text-[0.95rem] leading-[1.5]">
            {errorList.map((field) => (
              <li key={field} id={errorId(field)}>
                <a
                  href={`#${fieldId(field)}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(fieldId(field))?.focus();
                  }}
                  className="underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-red)]"
                >
                  {errors[field]}
                </a>
              </li>
            ))}
          </ul>
        )}
        {failure && (
          <p className="text-brand-red text-[0.95rem] leading-[1.5]">
            {failure} Please email me at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Enquiry from ${values.name}`)}&body=${encodeURIComponent(
                [
                  values.need,
                  values.timeline && `Timeline: ${values.timeline}`,
                  values.budget && `Budget: ${values.budget}`,
                  values.message,
                ]
                  .filter(Boolean)
                  .join("\n\n"),
              )}`}
              className="underline decoration-1 underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            instead — the link fills in what you wrote.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-10">
        {/* Same hand-drawn red ring as the Hero buttons, shown on hover/focus
            and held while sending. */}
        <button
          type="submit"
          aria-disabled={pending}
          onClick={(event) => pending && event.preventDefault()}
          className={`group text-brand-ivory relative -ml-6 inline-flex min-h-18 min-w-47.5 items-center justify-center text-[0.8rem] font-medium tracking-[0.18em] uppercase outline-none sm:min-w-50 ${pending ? "cursor-progress" : ""}`}
        >
          <svg
            viewBox="0 0 240 76"
            aria-hidden="true"
            className={`text-brand-red pointer-events-none absolute inset-0 size-full overflow-visible transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 ${pending ? "animate-pulse opacity-100" : "opacity-40"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <ellipse cx="120" cy="36" rx="117" ry="35" />
            <path d="M62 69c35 1 71 3 112 8" strokeLinecap="round" />
          </svg>
          <span className="relative decoration-1 underline-offset-6 group-focus-visible:underline">
            {pending ? "Sending…" : "Send it over"}
          </span>
        </button>

        <p
          id="hire-required-note"
          className="body-copy text-[0.95rem] font-light text-[#f5f1ea]/85"
        >
          Only your name, what you need and an email are required.
          <br />
          Prefer email?{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="border-b border-[#f5f1ea]/50 text-[#f5f1ea] transition-colors hover:text-[#f5f1ea] focus-visible:text-[#f5f1ea]"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </form>
  );
}
