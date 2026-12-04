/**
 * The short intro that sits under the navbar on the home page, straight
 * above "Projects at a glance".
 */
export default function Hero() {
  return (
    <div className="text-brand-ivory bg-black pt-8 sm:pt-14">
      <div className="page-container">
        <h1 className="hero-title max-w-190 text-[clamp(1.05rem,2vw,1.4rem)] leading-[1.35] tracking-[0.035em]">
          I&apos;m a designer working across identity, systems, and brand
          storytelling.
          <br className="hidden sm:block" /> My work sits between structure{" "}
          <span className="font-ivy-ora mr-[0.15em] italic">&amp;</span> instinct.
        </h1>
      </div>
    </div>
  );
}
