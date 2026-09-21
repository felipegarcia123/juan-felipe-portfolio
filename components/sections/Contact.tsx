import { ProfileLinks } from "@/components/ProfileLinks";
import { getEmailConfig } from "@/lib/contact/send-email";
import { ContactForm } from "./ContactForm";

export function Contact() {
  // Evaluated on the server at build/render time; only a boolean reaches the client.
  const configured = getEmailConfig() !== null;
  return <section id="contact" className="contact section" aria-labelledby="contact-title"><div className="container contact-inner">
    <div className="contact-intro">
      <p className="eyebrow">Let’s connect</p>
      <h2 id="contact-title">Let’s build something<br />with data <span>& AI.</span></h2>
      <p>Have a problem worth solving? Let’s talk.</p>
      <div className="contact-links"><ProfileLinks includeEmail /></div>
    </div>
    <ContactForm configured={configured} />
  </div></section>;
}
