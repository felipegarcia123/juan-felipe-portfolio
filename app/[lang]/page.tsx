import { notFound } from "next/navigation";
import { CreativeHero } from "@/components/sections/CreativeHero";
import { FraudStreamFeature } from "@/components/sections/FraudStreamFeature";
import { SelectedWork, MoreProjects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return <>
    <main id="main" className="creative-home">
      <CreativeHero locale={lang} dict={dict} />
      <SelectedWork locale={lang} dict={dict} />
      <FraudStreamFeature locale={lang} copy={dict.creative.fraud} newTabLabel={dict.a11y.newTab} />
      <Experience locale={lang} dict={dict} />
      <MoreProjects locale={lang} dict={dict} />
      <About dict={dict} />
      <Contact locale={lang} dict={dict} />
    </main>
  </>;
}
