import Image from "next/image";
import Link from "next/link";
export default function EducationStory({ locale }: { locale: "fr" | "en" }) {
  const en = locale === "en", base = en ? "/en" : "";
  const blocks = en ? [
    ["01 / APPLIED MATHEMATICS", "Reason about models", "University of Dschang · 2023", "Analysis, linear algebra, probability, statistics and numerical methods form the foundation of my work on data. They help me examine assumptions and interpret model outputs.", "uds-licence-mathematiques-appliquees", "Explore my mathematics background"],
    ["02 / COMPUTER SCIENCE", "Build working applications", "UQTR · 2023–2026", "My bachelor’s degree in Computer Science, concentration in Data Science, connects object-oriented programming, databases, software engineering and applied projects. Lucatex and Citoyen Actif illustrate these skills in different contexts.", "inf1011-genie-logiciel", "Explore software engineering"],
    ["03 / DATA & ARTIFICIAL INTELLIGENCE", "Evaluate before drawing conclusions", "Academic projects · 2025–2026", "Machine learning, causal inference and the EEG project brought my two backgrounds together: preparing data, comparing models and documenting what the results can—and cannot—support.", "sdd1004-apprentissage-automatique-applications", "Explore machine learning"]
  ] : [
    ["01 / MATHÉMATIQUES APPLIQUÉES", "Raisonner sur les modèles", "Université de Dschang · 2023", "Analyse, algèbre linéaire, probabilités, statistiques et méthodes numériques constituent les fondations de mon travail sur les données. Elles m’aident à examiner les hypothèses et à interpréter les résultats d’un modèle.", "uds-licence-mathematiques-appliquees", "Explorer ma formation en mathématiques"],
    ["02 / INFORMATIQUE", "Construire des applications utiles", "UQTR · 2023–2026", "Mon baccalauréat en informatique, concentration en science des données, relie programmation objet, bases de données, génie logiciel et projets appliqués. Lucatex et Citoyen Actif illustrent ces compétences dans des contextes différents.", "inf1011-genie-logiciel", "Explorer le génie logiciel"],
    ["03 / DONNÉES & INTELLIGENCE ARTIFICIELLE", "Évaluer avant de conclure", "Projets universitaires · 2025–2026", "L’apprentissage automatique, l’inférence causale et le projet EEG réunissent mes deux formations : préparer les données, comparer les modèles et documenter ce que les résultats permettent réellement de conclure.", "sdd1004-apprentissage-automatique-applications", "Explorer l’apprentissage automatique"]
  ];
  return <section className="education-story">
    <div className="education-intro"><div><p className="eyebrow">{en ? "Academic journey" : "Parcours universitaire"}</p><h1>{en ? "From mathematics to data science." : "Des mathématiques à la science des données."}</h1><p className="lead">{en ? "Two complementary degrees. One approach: understand the problem, build a solution and evaluate its usefulness." : "Deux formations complémentaires. Une même démarche : comprendre le problème, construire une solution et évaluer son utilité."}</p></div>
      <div className="education-portraits">
      <figure className="graduation-portrait"><Image src="/images/avatar/graduation.png" alt={en ? "Armel Hugo Tekeng in his graduation gown" : "Armel Hugo Tekeng en tenue de diplomation"} width={854} height={1281} sizes="(max-width: 600px) 280px, 300px" priority /><figcaption>{en ? "Graduation portrait" : "Portrait de diplomation"}</figcaption></figure>
      <figure className="graduation-portrait"><Image src="/images/avatar/graduation-home.png" alt={en ? "Armel Hugo Tekeng in graduation attire holding his UQTR diploma scroll" : "Armel Hugo Tekeng en toge avec son parchemin de diplomation UQTR"} width={1022} height={1279} sizes="(max-width: 700px) 280px, 300px" priority /><figcaption>{en ? "With my UQTR diploma scroll" : "Avec mon parchemin de diplomation UQTR"}</figcaption></figure>
      </div>
    </div>
    <section className="surface diploma-showcase" id="diplome" aria-labelledby="diploma-title">
      <div className="diploma-heading"><p className="eyebrow">{en ? "My diploma" : "Mon diplôme"}</p><h2 id="diploma-title">{en ? "Bachelor of Applied Science (B.Sc.A.) in Computer Science — UQTR" : "Baccalauréat ès sciences appliquées (B. Sc. A.) en informatique — UQTR"}</h2><p className="muted">{en ? "Conferred by the Université du Québec on October 28, 2026." : "Grade conféré par l’Université du Québec le 28 octobre 2026."}</p></div>
      <div className="diploma-grid">
        <figure className="diploma-figure"><a href="/images/diplome/diplome-uqtr-2026.jpg" target="_blank" rel="noopener"><Image src="/images/diplome/diplome-uqtr-2026.jpg" alt={en ? "Bachelor's diploma in Computer Science from the Université du Québec à Trois-Rivières awarded to Armel Hugo Tekeng" : "Diplôme de baccalauréat en informatique de l’Université du Québec à Trois-Rivières décerné à Armel Hugo Tekeng"} width={1800} height={1387} sizes="(max-width: 900px) 100vw, 560px" /></a><figcaption>{en ? "Diploma (click to enlarge)" : "Diplôme (cliquer pour agrandir)"}</figcaption></figure>
        <figure className="diploma-figure"><video controls preload="none" playsInline poster="/images/diplome/video-poster.jpg" width={1280} height={720}><source src="/videos/diplomation-uqtr-2026.mp4" type="video/mp4" />{en ? "Your browser cannot play this video." : "Votre navigateur ne peut pas lire cette vidéo."}</video><figcaption>{en ? "Graduation keepsake video (1 min 30 s, with music)" : "Vidéo souvenir de ma diplomation (1 min 30, avec musique)"}</figcaption></figure>
      </div>
    </section>
    <div className="learning-timeline">{blocks.map(b => <article key={b[0]}><p className="eyebrow">{b[0]}</p><p className="muted">{b[2]}</p><h2>{b[1]}</h2><p>{b[3]}</p><Link className="text-link" href={b[4].startsWith("uds-") ? `${base}/university#dschang-path` : `${base}/university/${b[4]}`}>{b[5]} →</Link></article>)}</div>
    <div className="surface learning-bridge"><p className="eyebrow">{en ? "From coursework to projects" : "Des cours aux réalisations"}</p><div className="bridge-grid">
      <Link href={`${base}/projects/eeg-causal`}><strong>{en ? "Statistics → EEG" : "Statistiques → EEG"}</strong><span>{en ? "Temporal evaluation and causal assumptions" : "Évaluation temporelle et hypothèses causales"}</span></Link>
      <Link href={`${base}/projects/projet-depression`}><strong>{en ? "Databases → Flask & MongoDB" : "Bases de données → Flask & MongoDB"}</strong><span>{en ? "Data management and semantic search" : "Gestion des données et recherche sémantique"}</span></Link>
      <Link href={`${base}/projects/citoyen-actif`}><strong>{en ? "Mobile development → Citoyen Actif" : "Développement mobile → Citoyen Actif"}</strong><span>{en ? "MVVM, persistence and teamwork" : "MVVM, persistance et travail en équipe"}</span></Link>
    </div></div>
  </section>;
}
