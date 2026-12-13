export type Experience = {
    slug: string;

    roleFr: string;
    roleEn: string;

    company: string;

    locationFr: string;
    locationEn: string;

    periodFr: string;
    periodEn: string;

    descriptionFr: string;
    descriptionEn: string;

    missionsFr: string[];
    missionsEn: string[];

    technologies: string[];
};

export const experiences: Experience[] = [
    {
        "slug": "lucatex-data-analyst",
        "roleFr": "Stagiaire Data Analyst",
        "roleEn": "Data Analyst Intern",
        "company": "Lucatex SARL",
        "locationFr": "Télétravail — Guinée-Bissau",
        "locationEn": "Remote — Guinea-Bissau",
        "periodFr": "Mars 2023 — Juillet 2023",
        "periodEn": "March 2023 — July 2023",
        "descriptionFr": "Stage en analyse de données orienté sur l’exploration de données commerciales, l’analyse statistique et la création de tableaux de bord interactifs afin d’améliorer la prise de décision basée sur les données.",
        "descriptionEn": "Data analysis internship focused on business data exploration, statistical analysis, and the creation of interactive dashboards to support data-driven decision making.",
        "missionsFr": [
            "Analyse de données et tendances de vente à l’aide de Python (pandas, matplotlib).",
            "Optimisation de la gestion des stocks basée sur l’analyse des données.",
            "Création de rapports interactifs et tableaux de bord via Tableau.",
            "Prévisions statistiques des ventes à l’aide de modèles de régression.",
            "Documentation des analyses et communication des résultats aux parties prenantes."
        ],
        "missionsEn": [
            "Analyzed sales data and trends using Python (pandas, matplotlib).",
            "Optimized inventory management based on data analysis.",
            "Developed interactive dashboards and reports using Tableau.",
            "Built statistical sales forecasts using regression models.",
            "Documented analyses and communicated insights to stakeholders."
        ],
        "technologies": [
            "Python",
            "Pandas",
            "Matplotlib",
            "Tableau",
            "Statistics"
        ]
    }
];
