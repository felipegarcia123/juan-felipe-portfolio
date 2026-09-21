import { ProfileLinks } from "@/components/ProfileLinks";
import { profile } from "@/data/profile";
import { contactLimits, contactReasons } from "@/lib/contact/validation";
import { getEmailConfig } from "@/lib/contact/send-email";
import type { Dictionary, Locale } from "@/lib/i18n";
import { ContactForm, type ContactFormLabels } from "./ContactForm";

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { contact } = dict;
  // Evaluated on the server at build/render time; only a boolean reaches the client.
  const configured = getEmailConfig() !== null;
  const labels: ContactFormLabels = {
    ...contact.form,
    messageHint: contact.form.messageHint(contactLimits.message.min),
    reasons: contactReasons.map((value) => ({ value, label: contact.form.reasons[value] })),
  };
  return <section id="contact" className="contact section" aria-labelledby="contact-title"><div className="container contact-inner">
    <div className="contact-intro">
      <p className="eyebrow">{contact.eyebrow}</p>
      <h2 id="contact-title">{contact.titleLine1}<br />{contact.titleLine2} <span>{contact.titleAccent}</span></h2>
      <p>{contact.intro}</p>
      <div className="contact-links"><ProfileLinks locale={locale} dict={dict} includeEmail /></div>
    </div>
    <ContactForm locale={locale} configured={configured} publicEmail={profile.links.email} labels={labels} />
  </div></section>;
}
