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
      <h2 id="contact-title">{locale === "es" ? "Hablemos." : "Let’s talk."}</h2>
      <p>{locale === "es" ? "Estoy abierto a oportunidades y colaboraciones en datos e IA." : "I’m open to opportunities and collaborations in data and AI."}</p>
      <div className="contact-links"><ProfileLinks locale={locale} dict={dict} includeEmail={configured} /></div>
    </div>
    {configured ? <ContactForm locale={locale} configured={configured} publicEmail={profile.links.email} labels={labels} /> : <div className="contact-direct"><p>{locale === "es" ? "Escríbeme directamente." : "Reach me directly."}</p><a href={`mailto:${profile.links.email}`} className="button button-primary">{locale === "es" ? "Enviar correo" : "Email me"} <span aria-hidden="true">↗</span></a><a className="contact-address" href={`mailto:${profile.links.email}`}>{profile.links.email}</a></div>}
  </div></section>;
}
