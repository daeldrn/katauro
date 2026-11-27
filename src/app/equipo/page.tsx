import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/SiteShell";
import TeamValuesCarousel from "@/components/TeamValuesCarousel";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = { title: "Nuestro equipo | Katauro", description: "Conoce el enfoque de Katauro, su trabajo desde La Habana y cómo contactar con el equipo.", alternates: { canonical: "/equipo" }, openGraph: { title: "Nuestro equipo | Katauro", description: "Diseño, oficio y curiosidad reunidos desde La Habana.", url: "/equipo", type: "website" } };
// Cifras publicadas en la página original de Katauro; confirmar su vigencia antes de publicar.
const teamStats = [
  { value: "20", label: "Trabajadores en el equipo" },
  { value: "50+", label: "Tipos de luminarias" },
  { value: "13", label: "Años de experiencia" },
  { value: "100+", label: "Proyectos realizados" },
];

export default function TeamPage() {
  return (
    <div className="mp-width mp-page mp-team">
      <section className="mp-team-hero" aria-labelledby="equipo-portada">
        <header className="mp-page-heading">
          <span className="mp-eyebrow"><span className="mp-eyebrow-line" />Katauro / Nuestro equipo</span>
          <div className="mp-team-hero-heading">
            <h1 id="equipo-portada">Luz hecha<br /><em>en La Habana.</em></h1>
            <a className="mp-text-link" href="#equipo-personas">Conoce al equipo <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </header>
        <figure className="mp-team-group-photo">
          <Image src="/images/equipo-original/team-group.jpg" alt="Fotografía grupal del equipo de Katauro en La Habana" width={1440} height={560} priority sizes="(max-width: 900px) calc(100vw - 32px), (max-width: 1264px) calc(100vw - 64px), 1200px" />
        </figure>
      </section>

      <TeamValuesCarousel />

      <section className="mp-team-people" aria-labelledby="equipo-personas">
        <Reveal className="mp-team-people-heading">
          <h2 id="equipo-personas">Ellos hacen <em>la magia.</em></h2>
          <p>En Katauro somos una familia, este es el equipo encargado del diseño y producción de nuestras luminarias.</p>
        </Reveal>
        <section className="mp-team-facts" aria-labelledby="equipo-cifras">
          <Reveal>
            <div className="mp-team-facts-head">
              <h3 id="equipo-cifras">El taller en <em>cifras.</em></h3>
              <span className="mp-team-facts-note">Cifras publicadas por Katauro</span>
            </div>
            <ul className="mp-team-facts-grid">
              {teamStats.map((stat) => <li key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></li>)}
            </ul>
          </Reveal>
        </section>
        <div className="mp-team-people-grid">
          {teamMembers.map((member) => (
            <article className="mp-team-person" key={member.image}>
              <div className="mp-team-person-image">
                <Image src={`/images/equipo-original/${member.image}`} alt={`Retrato de ${member.name}`} fill sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 25vw" />
              </div>
              <div className="mp-team-person-copy"><h3>{member.name}</h3><p>{member.role}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="contacto" className="mp-contact mp-team-contact" aria-labelledby="equipo-contacto">
        <div className="mp-team-contact-copy">
          <h2 id="equipo-contacto">Diseñar también es<br /><em>escuchar el espacio.</em></h2>
          <p>Katauro crea luminarias desde La Habana. Nos interesan las formas que permanecen, los materiales que revelan su textura y una luz que acompaña la vida cotidiana.</p>
          <p>Trabajamos cada pieza pensando en su encuentro con las personas y los lugares. Si tienes un proyecto o buscas una luminaria, conversemos.</p>
          <div className="mp-team-contact-actions">
            <a className="mp-button" href="https://wa.me/5353789828" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a>
            <Link className="mp-text-link" href="/catalogo">Ver luminarias <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
