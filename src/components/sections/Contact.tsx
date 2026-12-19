import { ContactForm } from "@/components/features/ContactForm";
import { EmailAddress } from "@/components/features/EmailAddress";
import { SocialLinks } from "@/components/layout/SocialLinks";

import { site } from "@/config/site";
export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="chapter band dots">
      <div className="frame two-pages items-center">
        <div>
          <h2 className="headline mb-6">Say hello</h2>
          <p className="prose-line mb-4">
            I’d love to hear what you’re building, especially if it’s something
            you use to study.
          </p>
          <EmailAddress />
          <p>Discord &nbsp; {site.discord}</p>
          <SocialLinks />
        </div>
        <div>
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
