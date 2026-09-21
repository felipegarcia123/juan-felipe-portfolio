import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { SelectedWork, MoreProjects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main id="main">
      <Hero locale={lang} dict={dict} />
      <SelectedWork locale={lang} dict={dict} />
      <Experience locale={lang} dict={dict} />
      <MoreProjects locale={lang} dict={dict} />
      <About dict={dict} />
      <Contact locale={lang} dict={dict} />
    </main>
  );
}
