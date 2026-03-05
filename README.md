# Portfolio - Sam Garbouz

Un portfolio moderne et professionnel créé avec Astro et déployé sur Vercel.

## 🌐 Site en ligne

[https://portfolio-sam-garbouz.vercel.app](https://portfolio-sam-garbouz.vercel.app)

> ✅ Site déployé à l'URL personnalisée ci-dessus

## 🛠️ Technologies utilisées

- **Astro** - Framework web statique
- **TypeScript** - Typage fort
- **Tailwind CSS** - Styles (via CSS custom properties)
- **Lucide Icons** - Icônes SVG
- **Vercel** - Déploiement

## 📁 Structure du projet

```
/
├── public/
│   └── avatar.svg
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Skills.astro
│   │   ├── Education.astro
│   │   ├── Certifications.astro
│   │   ├── Projects.astro
│   │   ├── Contact.astro
│   │   └── BackToTop.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── data/
│   │   └── profile.ts
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── vercel.json
└── package.json
```

## 🔧 Modification du contenu

Toutes les informations du portfolio sont centralisées dans le fichier `src/data/profile.ts`. Pour modifier le contenu :

1. Ouvrez `src/data/profile.ts`
2. Modifiez les données selon vos besoins
3. Les sections s'adaptent automatiquement (si pas de données, la section n'apparaît pas)

### Champs principaux :
- `personal` : Informations personnelles
- `stats` : Statistiques clés
- `technicalSkills` : Compétences techniques
- `softSkills` : Compétences soft (optionnel)
- `education` : Parcours académique
- `experience` : Expériences professionnelles (optionnel)
- `publications` : Publications (optionnel)
- `certifications` : Certifications (optionnel)
- `projects` : Projets
- `socialLinks` : Liens sociaux

## 🚀 Commandes utiles

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualisation du build
npm run preview

# Déploiement sur Vercel
vercel --yes --prod
```

## 📝 Personnalisation

### Thème
Le thème sombre est défini dans `src/layouts/BaseLayout.astro` via des CSS custom properties.

### Icônes
Toutes les icônes utilisent Lucide. Les paths SVG sont définis dans les frontmatters des composants.

### Responsive
Le site est entièrement responsive avec des breakpoints Tailwind.

## 📄 Licence

Ce projet est sous licence MIT.

---

Construit avec ❤️ en utilisant [Astro](https://astro.build) et déployé sur [Vercel](https://vercel.com).
