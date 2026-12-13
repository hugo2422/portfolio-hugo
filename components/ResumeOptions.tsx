import Link from "next/link";

const resumes = [
 {id:"software",fr:"hugo-tekeng-developpement",en:"hugo-tekeng-software-development",titleFr:"Développement logiciel",titleEn:"Software development",descFr:"Développeur logiciel junior, développeur backend Java/Python et analyste-programmeur.",descEn:"Junior software developer, Java/Python backend developer and programmer analyst."},
 {id:"data",fr:"hugo-tekeng-science-des-donnees",en:"hugo-tekeng-data-science",titleFr:"Science des données et IA appliquée",titleEn:"Data science and applied AI",descFr:"Scientifique de données junior, analyste de données/BI et projets d’IA appliquée.",descEn:"Junior data scientist, data/BI analyst and applied AI projects."}
];

export default function ResumeOptions({locale}: {locale: "fr" | "en"}) {
 const en=locale==="en";
 return <section className="flex flex-col gap-8"><header className="max-w-3xl"><p className="text-sm text-white/50">Curriculum vitae</p><h1 className="mt-3 text-4xl font-bold">{en?"Two resumes, one background":"Deux CV, un même parcours"}</h1><p className="mt-4 leading-relaxed text-white/65">{en?"Choose the resume that matches the role. Both present my education and projects, with a different emphasis on my skills. Each is available in English and French.":"Choisissez le CV adapté au poste. Les deux versions présentent mon parcours et mes projets, avec un éclairage différent sur mes compétences. Chacun est disponible en français et en anglais."}</p></header><div className="grid gap-6 md:grid-cols-2">
 {resumes.map(item=>{
  const main=en?item.en:item.fr, other=en?item.fr:item.en;
  return <article key={item.id} id={item.id} className="card-premium scroll-mt-24 rounded-2xl p-6"><h2 className="text-2xl font-semibold">{en?item.titleEn:item.titleFr}</h2><p className="mt-3 min-h-20 leading-relaxed text-white/65">{en?item.descEn:item.descFr}</p><div className="mt-5 flex flex-wrap gap-3"><a href={"/documents/"+main+".pdf"} target="_blank" rel="noopener noreferrer" className="btn-primary">{en?"View PDF":"Consulter le PDF"}</a><a href={"/documents/"+main+".pdf"} download className="btn-secondary">{en?"Download PDF":"Télécharger le PDF"}</a></div><a href={"/documents/"+other+".pdf"} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-white/60 underline underline-offset-4 hover:text-white">{en?"French version (PDF)":"English version (PDF)"} ↗</a></article>;
 })}
 </div><Link className="btn-tertiary w-fit" href={en?"/en/contact":"/contact"}>{en?"Contact me":"Me contacter"}</Link></section>;
}
