<div align="center">

# Tom Maudet

### Portfolio — Systèmes · Réseaux · Infrastructure

Un aperçu de mon parcours, de mes compétences et des projets que je construis, entre administration informatique, matériel et développement.

<p>
  <img src="https://img.shields.io/badge/Next.js-16-111111?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

**[Voir le site en ligne](https://portfolio.tom-maudet.fr)**

[Explorer le site](#-explorer-le-site) · [Veille automatique](#-veille-automatique) · [Certifications](#-certifications) · [Quelques projets](#-quelques-projets) · [Démarrer en local](#-démarrer-en-local)

</div>

---

## ✨ Le portfolio

J’ai créé ce site pour présenter mon parcours et les sujets sur lesquels je travaille. Il rassemble des projets de formation et des projets personnels autour des réseaux, des systèmes, de la domotique et de l’IoT, ainsi qu’une veille informatique mise à jour automatiquement.

L’interface s’adapte aux mobiles comme aux grands écrans. Elle propose un thème clair ou sombre, des animations discrètes et des pages de détail pour explorer les projets.

## 🧭 Explorer le site

| Page | Contenu |
|:--|:--|
| `/` | Ma présentation et mes domaines d’intérêt |
| `/competences` | Compétences regroupées par catégorie, avec filtre |
| `/experiences` | Stages, missions, technologies et points clés |
| `/projets` | Galerie des projets de formation et personnels |
| `/projets/[slug]` | Détail d’un projet : description, fonctionnalités, défi, solution et résultat, avec schémas et photos pour certains |
| `/certification` | Certifications en cours, obtenues et en préparation, avec les justificatifs disponibles |
| `/veille` | Actualités informatiques et failles de sécurité, mises à jour quatre fois par jour |
| `/contact` | Liens vers mes profils GitHub et LinkedIn |

## 📡 Veille automatique

La page [Veille](https://portfolio.tom-maudet.fr/veille/) réunit l’actualité informatique et les failles de sécurité à connaître, groupées par jour. Chaque source a son bouton, et une recherche permet de retrouver un produit ou une CVE. Un décompte indique le temps restant avant la prochaine mise à jour.

| Onglet | Source | Contenu affiché |
|:--|:--|:--|
| Actualités | [IT-Connect](https://www.it-connect.fr/), [Le Monde Informatique](https://www.lemondeinformatique.fr/), [LeMagIT](https://www.lemagit.fr/), [Next](https://next.ink/) | Titres et liens des articles des 14 derniers jours, 30 au plus par média |
| Failles de sécurité | [CERT-FR](https://www.cert.cyber.gouv.fr/) | Les 10 dernières alertes et les 40 derniers avis |
| Failles de sécurité | [CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Failles déjà exploitées, signalées depuis 30 jours |
| Failles de sécurité | [NVD](https://nvd.nist.gov/) | Failles des 7 derniers jours, notées 8 ou plus, sur des produits d’infrastructure |

**Fonctionnement**

1. GitHub Actions lance `scripts/veille.mjs` à 0 h, 6 h, 12 h et 18 h (heure de Paris), ainsi qu’à chaque publication.
2. Le script lit les flux publics, trie les informations et écrit `public/veille.json`. Aucune clé d’API n’est nécessaire.
3. Le site est reconstruit avec ces données, puis publié.

Si une source ne répond pas, ses dernières données publiées restent affichées et la page le signale. GitHub peut lancer une collecte avec un peu de retard aux heures de forte charge.

## 🎓 Certifications

| Statut | Certifications et formations |
|:--|:--|
| En cours | Fortinet NSE 1 |
| Obtenues | Projet Voltaire, Cisco *Network Addressing and Basic Troubleshooting*, Cisco *Introduction to Cybersecurity*, Docker, Azure, Pix, Grafana |
| En préparation | CCNA, Zabbix, TOEIC |

Les dates et les justificatifs sont sur la page [Certifications](https://portfolio.tom-maudet.fr/certification/).

## 🚀 Quelques projets

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🖥️ Systèmes et réseaux</h3>
      <ul>
        <li><strong>SEQUOIA</strong> (en cours) — Prototype pour des services Culture et Sport : réseaux séparés, OSPF, DMZ, ACL, Active Directory et supervision Nagios.</li>
        <li><strong>LogoNet</strong> — Infrastructure hybride Windows Server et Debian, services réseau et documentation technique.</li>
        <li><strong>Réseau interservices</strong> — Réseaux Cisco segmentés, routage, DHCP et Active Directory.</li>
        <li><strong>CakeBio</strong> — Réseau d’entreprise segmenté en VLAN : plan d’adressage, simulation Packet Tracer et arborescence Active Directory.</li>
        <li><strong>HomeLab</strong> — Laboratoire personnel : Proxmox, Docker, Home Assistant et accès distant par Tailscale.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🔧 Prototypes et automatisation</h3>
      <ul>
        <li><strong>FaciLock</strong> — Serrure connectée prototype avec Raspberry Pi 5, Python et interface React (<a href="https://github.com/constantseg/FaciLock">dépôt GitHub</a>).</li>
        <li><strong>Volets domotiques</strong> — Pilotage de volets Somfy RTS avec ESP32, Home Assistant et Node-RED.</li>
        <li><strong>Surveillance de filaments</strong> — Prototype ESP32 et capteurs pour suivre température et humidité.</li>
      </ul>
    </td>
  </tr>
</table>

Les pages de LogoNet, du Réseau interservices et de CakeBio montrent des schémas (réseau, adressage ou arborescence) et le planning ; celle de FaciLock montre le prototype, son câblage et l’application.

## 🧰 Technologies du site

<p>
  <img src="https://img.shields.io/badge/Next.js-Framework-111111?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-Interface-149ECA?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-Typage-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Styles-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animations-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Lucide-Icônes-F67373?style=flat-square" alt="Lucide" />
</p>

Le site utilise l’App Router de Next.js. Les contenus sont stockés dans des fichiers du dépôt : il n’y a ni base de données ni serveur. Seule la veille interroge des sources externes, au moment de la construction du site et jamais depuis le navigateur du visiteur.

## 🗂️ Arborescence principale

```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml        # Collecte de la veille et publication sur GitHub Pages
├── app/                            # Pages et routes Next.js
│   ├── page.tsx                    # Accueil
│   ├── layout.tsx                  # Mise en page commune et métadonnées
│   ├── competences/
│   │   └── page.tsx                # Compétences et filtre par catégorie
│   ├── experiences/
│   │   └── page.tsx                # Expériences et timeline
│   ├── projets/
│   │   ├── page.tsx                # Galerie des projets
│   │   └── [slug]/
│   │       └── page.tsx            # Détail dynamique d’un projet
│   ├── certification/
│   │   └── page.tsx                # Certifications et documents
│   ├── veille/
│   │   └── page.tsx                # Veille : actualités et failles de sécurité
│   └── contact/
│       └── page.tsx                # Réseaux sociaux
├── components/                     # Composants réutilisés
│   ├── Navbar.tsx                  # Navigation, menu mobile et thème
│   ├── Footer.tsx                  # Pied de page et réseaux sociaux
│   ├── FooterContact.tsx           # Invitation « Parlons-en » du pied de page
│   ├── MotionFade.tsx              # Animation d’apparition
│   ├── SectionTitle.tsx            # En-tête de section
│   ├── StatusBadge.tsx             # État d’un projet
│   ├── UpdateCountdown.tsx         # Décompte avant la prochaine mise à jour de la veille
│   ├── VeilleBoard.tsx             # Onglets, sources, recherche et liste de la veille
│   └── Providers.tsx               # Thème et configuration des animations
├── lib/                            # Données affichées dans le portfolio
│   ├── projects.ts                 # Projets et leurs détails
│   ├── experiences.ts              # Expériences professionnelles
│   ├── certifications.ts           # Certifications et justificatifs
│   ├── schedule.ts                 # Horaires de mise à jour de la veille
│   ├── skills.ts                   # Catégories de compétences
│   └── veille.ts                   # Types et données de la veille
├── public/
│   ├── favicon.svg
│   ├── certifications/             # Justificatifs PDF, badges et logos
│   ├── images/                     # Photos et schémas, un dossier par projet
│   ├── robots.txt
│   ├── sitemap.xml
│   └── veille.json                 # Données de la veille, générées par le script
├── scripts/
│   └── veille.mjs                  # Collecte des actualités et des failles
├── styles/
│   └── globals.css                 # Styles globaux
├── eslint.config.mjs               # Configuration ESLint
├── next.config.js                  # Configuration Next.js
├── package.json                    # Dépendances et scripts npm
├── postcss.config.js               # Configuration PostCSS
├── tailwind.config.ts              # Thème Tailwind CSS
└── tsconfig.json                   # Configuration TypeScript
```

## 💻 Démarrer en local

Il faut disposer de **Node.js 20.9 ou d’une version ultérieure** et de **npm**.

```bash
npm ci
npm run dev
```

Le site est alors accessible à l’adresse [http://localhost:3000](http://localhost:3000).

## 🌍 Publication gratuite

Le site est hébergé gratuitement avec **GitHub Pages** et accessible à l’adresse [https://portfolio.tom-maudet.fr](https://portfolio.tom-maudet.fr). La zone DNS de ce domaine est gérée chez **Cloudflare** ; Cloudflare dirige le domaine vers GitHub Pages, qui sert le site.

À chaque push sur la branche `main`, et quatre fois par jour pour la veille, GitHub Actions génère le site statique et le publie sur GitHub Pages. La configuration du domaine personnalisé se fait dans **Settings → Pages** dans le dépôt GitHub, tandis que ses enregistrements DNS se gèrent dans le tableau de bord Cloudflare.

Les pages de projets sont générées à partir de `lib/projects.ts` pendant le build. Le site publié est statique : en dehors de la veille, un changement de contenu n’est visible qu’une fois poussé sur la branche `main`.

| Commande | Utilité |
|:--|:--|
| `npm run dev` | Démarrer le serveur de développement |
| `npm run lint` | Vérifier le code avec ESLint |
| `npm run build` | Compiler le projet et vérifier les types |
| `npm run veille` | Actualiser les données de la veille en local |

## ✏️ Mettre à jour le contenu

Les données du portfolio sont séparées des pages afin de faciliter leur modification :

- **Ajouter ou modifier un projet** : compléter l’objet correspondant dans `lib/projects.ts`. Un projet comprend un identifiant, un slug, une catégorie (`course` ou `personal`), ses textes, technologies, fonctionnalités et son état (`completed` ou `in-progress`). Les pages de galerie et de détail sont générées à partir de cette liste ; l’adresse d’un nouveau projet est à ajouter à la main dans `public/sitemap.xml`. Dans `app/projets/page.tsx`, `first` indique si les projets en cours ou terminés passent en premier dans chaque catégorie. Le champ `planned` liste les évolutions prévues, affichées sous « Prochaines étapes ». Pour illustrer un projet, placer les fichiers dans un dossier à son nom dans `public/images/`, puis remplir le champ `images` avec, pour chaque image, ses dimensions, un texte alternatif (`alt`), une légende (`caption`) et son emplacement (`place` : en-tête, description, défi, solution ou résultat). Un même emplacement peut recevoir plusieurs images, sauf l’en-tête, qui n’en affiche qu’une.
- **Ajouter une expérience** : renseigner `lib/experiences.ts` avec le poste, l’organisme, la période, les technologies et les missions.
- **Ajouter une compétence** : ajouter une catégorie et ses éléments dans `lib/skills.ts`.
- **Ajouter une certification** : compléter `lib/certifications.ts` et placer le certificat PDF ainsi que, si disponible, son badge dans `public/certifications/`, puis renseigner leurs chemins publics. Le champ `date` détermine l’affichage :
  - une date : la certification est obtenue et comptée sur l’accueil ;
  - `"En cours"` : elle est placée en haut de la page ;
  - `"À venir"` : elle est placée en bas, avec la mention « En préparation ».
- **Régler la veille** : les médias (`newsFeeds`), les produits suivis (`infrastructureVendors`) et la note minimale (`MIN_SCORE`) se changent dans `scripts/veille.mjs`. Un nouveau média doit aussi être ajouté dans `components/VeilleBoard.tsx`, avec sa présentation et son bouton. Le fichier `public/veille.json` est généré : il ne faut pas le modifier à la main.
- **Changer les horaires de la veille** : modifier `cron` dans `.github/workflows/deploy-pages.yml` et `lib/schedule.ts`, sinon le décompte affiché sera faux.
- **Modifier l’interface** : les pages se trouvent dans `app/`, les éléments partagés dans `components/` et les styles globaux dans `styles/globals.css`.

## 🤝 Restons en contact

Retrouvez mes autres projets ou contactez-moi sur [GitHub](https://github.com/T0myto) et [LinkedIn](https://www.linkedin.com/in/tom-maudet-244aa7336/).

<div align="center">
  <sub>Portfolio conçu et développé par Tom Maudet.</sub>
</div>
