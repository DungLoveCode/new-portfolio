import { ContactForm } from "@/components/features/ContactForm";
import { EmailAddress } from "@/components/features/EmailAddress";
import { FlightTrail } from "@/components/motion/FlightTrail";
import { site } from "@/config/site";
export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="chapter cover">
      <div className="frame two-pages items-center">
        <div data-reveal="">
          <h2 className="headline mb-6">
            Say <em>hello</em>
          </h2>
          <p className="prose-line mb-4">
            I’d love to hear what you’re building, especially if it’s something
            you use to study.
          </p>
          <EmailAddress />
          <p>Discord &nbsp; {site.discord}</p>
          <p>{site.location}</p>
          <svg
            data-reveal="trail"
            viewBox="0 0 480 150"
            aria-hidden="true"
            className="mt-4 w-3/5 max-w-md md:w-4/5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <FlightTrail
              dashes="6 7"
              path="M0 94C99 -8 191 168 244 121C299 72 193 56 222 112Q264 186 377 68"
            />
            <g
              transform="translate(350 42) rotate(-14)"
              stroke="var(--cover)"
              strokeLinejoin="round"
              strokeWidth="3"
            >
              <rect width="112" height="76" fill="currentColor" />
              <path
                d="M0 76L56 28 112 76M0 0L56 48 112 0"
                fill="currentColor"
              />
            </g>
          </svg>
        </div>
        <div data-reveal="">
          <noscript>
            <style>{".letter { display:none }"}</style>
            <p>
              Please use the email link to contact me when JavaScript is off.
            </p>
          </noscript>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
