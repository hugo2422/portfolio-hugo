# Portfolio — Armel Hugo Tekeng

Site personnel bilingue (français / anglais) : **[hugotekeng.com](https://www.hugotekeng.com)**

Diplômé du baccalauréat en informatique de l'UQTR (2026, concentration science des données). Ce site présente mes projets, mon expérience, mes cours universitaires et mes deux CV (développement logiciel et science des données).

## Stack

- **TypeScript** + **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS 4**
- Déploiement continu sur **Vercel** : chaque push sur `main` met le site à jour.

## Ce qui est intéressant dans le code

**Le contenu est séparé de l'affichage.** Tous les textes (projets, expériences, cours, profil) sont dans des fichiers de données typés dans `data/`, avec chaque champ en français et en anglais (`titleFr` / `titleEn`, etc.). Les composants ne contiennent pas de texte en dur.

**Les pages sont générées à partir des données.** Les fiches de projets et de cours utilisent des routes dynamiques (`[slug]`). Celles des projets utilisent en plus `generateStaticParams` et `generateMetadata` : chaque entrée de `data/projects.ts` devient une page statique, avec son titre et sa description pour le référencement, dans les deux langues.

**Ajouter un projet = modifier un seul fichier.** On ajoute une entrée dans `data/projects.ts` (et dans `data/featured-projects.ts` pour l'afficher en accueil), et les versions française et anglaise suivent. Le typage TypeScript empêche d'oublier un champ ou une traduction.

## Structure

```
app/              Pages en français (accueil, projets, expérience, cours, CV, services, contact…)
app/en/           Mêmes pages en anglais, qui lisent les mêmes données
components/       Composants réutilisables (Navbar, FeaturedProjects, ProjectCaseStudy…)
data/             Contenu typé et bilingue
  projects.ts           Fiches détaillées des projets
  featured-projects.ts  Projets mis en avant sur l'accueil
  experience.ts         Expérience professionnelle
  university.ts         Cours de l'UQTR
  case-studies.ts       Études de cas (défi, démarche, impact, limites)
  profile.ts            Présentation et textes de l'accueil
public/documents/ CV en PDF (développement et science des données)
public/images/    Captures d'écran des projets
```

## Projets présentés

- **ERP Lucatex** — système de gestion en Java / Spring Boot / PostgreSQL, utilisé chaque jour en production
- **Citoyen Actif** — application Android de signalements citoyens (MVVM, Room, Firebase, Google Maps)
- **Inférence causale : tabagisme et sommeil** — Double Machine Learning sur près de 300 000 observations
- **EEG et état des yeux** — PyTorch et analyse causale
- **Données sur la dépression** — application Flask, MongoDB et modèles de ML
- **EcomOS AI** — outil d'analyse pour le commerce en ligne (en cours)

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000). Pour vérifier la version de production : `npm run build`.

## Contact

- Site : [hugotekeng.com](https://www.hugotekeng.com)
- LinkedIn : [linkedin.com/in/hugo-tekeng](https://www.linkedin.com/in/hugo-tekeng)
