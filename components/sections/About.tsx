import type { Dictionary } from "@/lib/i18n";
import Image from "next/image";
import { profile } from "@/data/profile";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <figure className="about-portrait">
            <Image
              src="/images/IMG_9622.jpg"
              alt={profile.name}
              width={1169}
              height={1465}
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 420px"
            />
          </figure>
          <div className="about-content">
            <div className="about-heading">
              <h2 id="about-title">{dict.nav.about}</h2>
            </div>
            <div className="about-copy">{about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
