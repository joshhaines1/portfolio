import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-5xl gap-x-12 px-5 pt-6 sm:px-8 md:grid-cols-[auto_1fr] md:gap-x-8"
    >
      <div className="order-2 -mb-3 flex items-end justify-center md:order-1 md:justify-start lg:gap-2">
        {/* The first name runs down the side of the photo; screen readers get the full name. */}
        <h1
          id="hero-title"
          aria-label="Josh Haines"
          translate="no"
          className="relative z-[1] mb-14 flex flex-col items-center self-end font-sans font-black text-[clamp(6.5rem,34vw,8.125rem)] leading-[0.8] md:text-[clamp(8.5rem,18vw,11.25rem)]"
        >
          {[..."JOSH"].map((letter, index) => (
            <span key={letter} aria-hidden="true" className="enter" style={{ animationDelay: `${index * 50}ms` }}>
              {letter}
            </span>
          ))}
        </h1>
        <Image
          src="/images/josh-standing.png"
          alt="Josh Haines"
          width={632}
          height={1200}
          preload
          className="h-[min(26rem,112vw)] w-auto md:h-[28rem] lg:h-[36rem]"
        />
      </div>
      <div className="order-1 flex flex-col items-end pb-10 text-right md:order-2 md:justify-center md:pb-24">
        <p className="enter font-serif text-[clamp(1.65rem,8vw,2.25rem)] leading-[1.08] md:text-[clamp(1.9rem,4vw,3.5rem)]">
          <span className="block whitespace-nowrap">
            Software Engineer <em className="text-emphasis">&amp;</em>
          </span>
          <span className="block whitespace-nowrap">Computer Science Student</span>
        </p>
        <p className="mt-6 max-w-[46ch] text-lg text-muted">
          I&apos;m <span translate="no" className="font-bold text-ivory">Josh Haines</span>, a software engineering
          student at Wisconsin Lutheran College with experience building full-stack applications, backend
          services, and distributed cloud systems.
        </p>
        <div className="enter [animation-delay:60ms] mt-10 flex flex-wrap items-center justify-end gap-x-8 gap-y-4">
          <a href="https://www.linkedin.com/in/josh-haines/" className="link inline-flex min-h-11 items-center">
            LinkedIn
          </a>
          <a href="#contact" className="button">
            Contact me
          </a>
        </div>
      </div>
    </section>
  );
}
