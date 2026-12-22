import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero mx-auto grid max-w-5xl gap-x-12 px-5 pt-6 sm:px-8 md:grid-cols-[auto_1fr] md:gap-x-8"
    >
      <div className="hero-drift flex items-end justify-center md:-mb-3 md:justify-start">
        {/* The first name runs down the side of the photo; screen readers get the full name. */}
        <h1
          id="hero-title"
          aria-label="Josh Haines"
          translate="no"
          className="hero-drift-name relative z-[1] mb-14 flex flex-col items-center self-end font-sans font-black text-[clamp(6.5rem,34vw,8.125rem)] leading-[0.8] [text-shadow:0_0_0.5rem_rgb(24_24_26/0.8)] md:text-[clamp(8.5rem,18vw,11.25rem)]"
        >
          {[..."JOSH"].map((letter, index) => (
            <span key={letter} aria-hidden="true" className="enter enter-letter" style={{ animationDelay: `${index * 70}ms` }}>
              {letter}
            </span>
          ))}
        </h1>
        <Image
          src="/images/josh-title-photo.png"
          alt="Josh Haines"
          width={629}
          height={1200}
          preload
          className="enter enter-photo photo-crop -ml-[min(6vw,1.5rem)] -mr-10 h-[min(32rem,114vw)] w-[min(22.5rem,80vw)] max-w-none shrink-0 object-cover object-top md:-ml-6 md:-mr-26 md:h-[clamp(29rem,57vw,36rem)] md:w-[calc(12rem+20.8vw)] lg:-mr-32 lg:h-[36rem] lg:w-[27rem]"
        />
      </div>
      {/* From md up the photo runs under this column, so its right arm sits below the "C" of "Computer". */}
      <div className="relative z-[1] flex flex-col items-start pb-20 pt-8 md:items-end md:justify-center md:pb-24 md:pt-0 md:text-right">
        <p className="enter [animation-delay:200ms] font-serif text-[clamp(1.65rem,8vw,2.25rem)] leading-[1.08] md:text-[calc(10vw-2.9rem)] lg:text-[3.25rem]">
          <span className="block whitespace-nowrap">
            Software Engineer <em className="text-emphasis">&amp;</em>
          </span>
          <span className="block whitespace-nowrap">Computer Science Student</span>
        </p>
        <p className="enter [animation-delay:260ms] mt-6 max-w-[46ch] text-lg text-muted">
          I&apos;m <span translate="no" className="font-bold text-ivory">Josh Haines</span>, a software engineering
          student at Wisconsin Lutheran College with experience building full-stack applications, backend
          services, and distributed cloud systems.
        </p>
        <div className="enter [animation-delay:320ms] mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end">
          <a href="https://www.linkedin.com/in/josh-haines/" target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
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
