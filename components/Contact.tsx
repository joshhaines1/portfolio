import ContactForm from "./ContactForm";

const linkClass = "link inline-flex min-h-11 items-center";

export default function Contact() {
  return (
    <div className="px-5 pt-16 sm:px-8">
      <section id="contact" aria-labelledby="contact-title" className="mx-auto grid max-w-5xl gap-14 md:grid-cols-[2fr_3fr] md:gap-16">
        <div>
          <h2 id="contact-title" className="font-serif text-5xl leading-[1.02] md:text-6xl">
            I&apos;d Love To <em className="text-emphasis">Hear From You.</em>
          </h2>
          <p className="mt-6 text-lg text-muted">
            Whether it&apos;s a question, an opportunity, or you just want to chat, send me a message!
            I am always looking to connect!
          </p>
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-muted">Where to find me</dt>
              <dd className="inline-flex min-h-11 items-center">Milwaukee, Wisconsin</dd>
            </div>
            <div>
              <dt className="text-muted">Email me at</dt>
              <dd>
                <a href="mailto:josh@joshhaines.dev" className={linkClass}>
                  josh@joshhaines.dev
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Connect with me</dt>
              <dd>
                <a href="https://www.linkedin.com/in/josh-haines/" className={linkClass}>
                  LinkedIn
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Call me at</dt>
              <dd>
                <a href="tel:+12627208203" className={linkClass}>
                  262-720-8203
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </section>
      <footer id="business-info" className="mx-auto mt-24 max-w-5xl border-t border-line py-8 text-center text-[0.9375rem] text-muted">
        This website is affiliated with Josh Haines LLC, the business entity behind Betify and other
        development work.
      </footer>
    </div>
  );
}
