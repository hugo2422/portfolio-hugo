export const profile = {
  "fr": {
    "name": "Armel Hugo Tekeng",
    "location": "Trois-Rivières, QC",
    "headline": "Développement logiciel · Science des données · IA appliquée | Java · Python · SQL | Diplômé de l’UQTR",
    "hero": {
      "badge": "Diplômé en 2026 · À la recherche d’un emploi junior",
      "title": "Développement logiciel, science des données & IA appliquée",
      "subtitle": "Diplômé du baccalauréat en informatique de l’UQTR, je conçois des applications fiables, j’analyse et je modélise les données, et j’intègre l’IA là où elle apporte une vraie valeur.",
      "ctas": {
        "primary": "Me contacter",
        "secondary": "Voir mes projets",
        "tertiary": "Mes deux CV"
      }
    },
    "about": {
      "title": "À propos",
      "paragraphs": [
        "Diplômé du baccalauréat en informatique de l’UQTR en 2026, concentration en science des données, je suis également titulaire d’une licence en mathématiques appliquées de l’Université de Dschang (2023).",
        "Mon profil réunit trois domaines complémentaires. En développement logiciel, je conçois des applications Java / Spring Boot, Python et TypeScript, des API aux interfaces. En science des données, je prépare et explore les données, je les modélise (statistiques, apprentissage automatique, inférence causale) et je présente les résultats clairement.",
        "Mon intérêt pour l’intelligence artificielle se concrétise dans des projets d’apprentissage automatique, d’apprentissage profond et de recherche sémantique. Je m’attache à comparer les modèles, à documenter leurs limites et à relier leurs résultats à un besoin réel.",
        "J’ai conçu et développé un système de gestion que Lucatex SARL a décidé d’adopter et utilise chaque jour. Mes projets universitaires et personnels comprennent aussi une application Android, une application Flask/MongoDB, une étude EEG et le prototype e-commerce EcomOS AI.",
        "J’aime comprendre les besoins des utilisateurs, construire des solutions utiles et expliquer ce que les données permettent réellement de conclure, y compris leurs limites.",
        "Je recherche un poste junior en développement logiciel, en science des données ou en IA appliquée, où je peux à la fois construire des applications fiables et tirer des données des résultats utiles."
      ]
    },
    "contact": {
      "email": "tekenghugo7750@gmail.com",
      "phone": "(819) 266-7890"
    }
  },
  "en": {
    "name": "Armel Hugo Tekeng",
    "location": "Trois-Rivières, QC",
    "headline": "Software development · Data science · Applied AI | Java · Python · SQL | UQTR graduate",
    "hero": {
      "badge": "2026 graduate · Seeking junior opportunities",
      "title": "Software development, data science & applied AI",
      "subtitle": "A UQTR Computer Science graduate, I build reliable applications, analyze and model data, and integrate AI where it adds real value.",
      "ctas": {
        "primary": "Contact me",
        "secondary": "View projects",
        "tertiary": "My resumes"
      }
    },
    "about": {
      "title": "About",
      "paragraphs": [
        "I graduated from UQTR in 2026 with a bachelor’s degree in Computer Science, concentration in Data Science. I also hold a degree in Applied Mathematics from the University of Dschang (2023).",
        "My profile brings together three complementary areas. In software development, I build Java / Spring Boot, Python and TypeScript applications, from APIs to user interfaces. In data science, I prepare and explore data, model it (statistics, machine learning, causal inference) and present the results clearly.",
        "My interest in artificial intelligence takes shape in machine learning, deep learning and semantic search projects. I focus on comparing models, documenting their limitations and connecting their outputs to a real need.",
        "I designed and built a management system that Lucatex SARL decided to adopt and uses every day. My academic and personal projects also include an Android app, a Flask/MongoDB application, an EEG study and the EcomOS AI e-commerce prototype.",
        "I enjoy understanding user needs, building useful applications and explaining what data can support, including the limits of the results.",
        "I am looking for a junior role in software development, data science or applied AI, where I can both build reliable applications and turn data into useful results."
      ]
    },
    "contact": {
      "email": "tekenghugo7750@gmail.com",
      "phone": "(819) 266-7890"
    }
  }
} as const;
export type Locale = keyof typeof profile;
