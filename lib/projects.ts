export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Endroit de la page où l’image s’affiche. */
  place: "header" | "description" | "challenge" | "solution" | "result";
}

export interface Project {
  id: string;
  slug: string;
  category: "course" | "personal";
  title: string;
  shortDesc: string;
  fullDesc: string;
  images?: ProjectImage[];
  technologies: string[];
  features: string[];
  /** Évolutions prévues, affichées à part de ce qui est déjà en place. */
  planned?: string[];
  challenge: string;
  solution: string;
  result: string;
  github?: string;
  demo?: string;
  status: "completed" | "in-progress";
}

export const projects: Project[] = [
  {
    id: "6",
    slug: "infrastructure-logonet",
    category: "course",
    title: "Infrastructure système et réseau LogoNet",
    shortDesc:
      "Conception d'une infrastructure hybride avec annuaire centralisé, services réseau, serveur web et stratégie de sauvegarde.",
    fullDesc:
      "Projet de PPE réalisé en équipe dans le cadre de la formation. Pour répondre aux besoins de l'entreprise fictive LogoNet, le projet prévoit une infrastructure composée d'un contrôleur de domaine Windows Server 2022, de serveurs Debian dédiés aux services réseau et web, ainsi que d'un poste client Windows 10 pour les tests. La documentation couvre l'analyse des besoins, la planification, les procédures de configuration et les vérifications.",
    images: [
      {
        place: "description",
        src: "/images/logonet/arborescence.svg",
        width: 1200,
        height: 1144,
        alt: "Arborescence du domaine LogoNet.local : l’unité d’organisation entreprise contient les unités méthodes, Production, Secrétaires et Division. Chacune a son groupe avec un dossier commun, et chaque utilisateur a un dossier personnel.",
        caption: "L’arborescence Active Directory et les dossiers réseau de chaque service",
      },
      {
        place: "result",
        src: "/images/logonet/gantt.svg",
        width: 1200,
        height: 1176,
        alt: "Diagramme de Gantt du 15 janvier au 30 avril 2026 : DNS de mi-janvier à mi-mars, serveur web en février, DHCP en mars, RAID 5 en mars, stratégies de groupe, modes opératoires et tests en avril, sauvegarde sur toute la durée.",
        caption: "Le planning du projet, du 15 janvier au 30 avril 2026",
      },
    ],
    technologies: [
      "Windows Server 2022",
      "Active Directory",
      "GPO",
      "Debian",
      "Kea DHCP / ISC DHCP",
      "BIND9",
      "Apache2",
      "RAID 5",
      "DNS",
      "Sauvegarde",
    ],
    features: [
      "Conception du domaine Active Directory LogoNet.local avec unités d'organisation, comptes utilisateurs et groupes métiers.",
      "Préparation de lecteurs réseau personnels et partagés, avec leur mappage par stratégies de groupe (GPO).",
      "Configuration d'un service DHCP sous Debian, avec étendue d'adresses, options réseau et réservations.",
      "Configuration de BIND9 et des zones DNS directe et inverse pour les machines du réseau.",
      "Préparation d'un serveur web Apache avec un VirtualHost accessible à l'adresse www.logonet.local.",
      "Étude d'un stockage RAID 5 et de procédures de sauvegarde manuelle et automatisée.",
      "Rédaction de modes opératoires et planification des étapes du projet avec un diagramme de Gantt.",
      "Préparation de tests réseau et client, dont la vérification de l'adressage IP et du DNS.",
    ],
    challenge:
      "Concevoir une infrastructure cohérente associant l'administration centralisée des utilisateurs sous Windows Server et des services réseau sous Linux, tout en prenant en compte la protection et la disponibilité des données.",
    solution:
      "Définir une architecture hybride autour d'un contrôleur de domaine Windows Server 2022 et de serveurs Debian dédiés au DHCP, au DNS, au web et à la sauvegarde, puis documenter les configurations et les tests à réaliser.",
    result:
      "Production d'un dossier technique structuré comprenant l'analyse des besoins, le planning, les procédures d'installation et de configuration, ainsi qu'une démarche de validation du prototype.",
    status: "completed",
  },
  {
    id: "7",
    slug: "reseau-interservices-cisco",
    category: "course",
    title: "Réseau interservices Cisco et Windows Server",
    shortDesc:
      "Conception et mise en place d'un réseau reliant les services Commercial, Technique et Direction.",
    fullDesc:
      "Projet de formation documenté par une maquette Cisco Packet Tracer et une réalisation avec le matériel disponible. L'architecture répartit les services Commercial et Technique sur des réseaux distincts et place les serveurs dans le réseau Direction. Deux routeurs Cisco assurent l'interconnexion des réseaux ; les postes clients et le serveur Windows sont utilisés pour configurer et tester les services.",
    images: [
      {
        place: "description",
        src: "/images/interservices/reseau.svg",
        width: 1260,
        height: 784,
        alt: "Schéma du réseau : les services Commercial et Technique sont reliés, chacun par un switch, au routeur R_Comm_Tech. Le serveur de la Direction est relié par un switch au routeur R_Direction. Une liaison série relie les deux routeurs.",
        caption: "Le schéma du réseau, d’après la maquette Packet Tracer",
      },
      {
        place: "solution",
        src: "/images/interservices/adressage.svg",
        width: 1260,
        height: 980,
        alt: "Plan d’adressage : Commercial 192.168.10.0, Technique 192.168.20.0 et Direction 192.168.30.0, avec le masque 255.255.255.0 et une passerelle en .254. Le serveur a l’adresse 192.168.30.1. Liaison série 172.16.0.0, masque 255.255.0.0, entre 172.16.0.1 et 172.16.0.2.",
        caption: "Le plan d’adressage, réseau par réseau",
      },
      {
        place: "result",
        src: "/images/interservices/gantt.svg",
        width: 1260,
        height: 568,
        alt: "Planning en cinq séances, du 20 novembre au 18 décembre : analyse des besoins, diagramme de Gantt et maquette Packet Tracer à la première séance, puis réalisation avec le matériel et tests. Le document technique est rédigé sur toute la durée.",
        caption: "Le planning du projet, du 20 novembre au 18 décembre",
      },
    ],
    technologies: [
      "Cisco Packet Tracer",
      "Routeurs Cisco 2911",
      "Switchs Cisco 2960",
      "Windows Server 2019",
      "DHCP",
      "Routage",
      "IP Helper",
      "Active Directory",
      "GPO",
    ],
    features: [
      "Conception d'une topologie pour les réseaux Commercial, Technique et Direction, avec plan d'adressage IP.",
      "Interconnexion des réseaux à l'aide de deux routeurs Cisco et de liaisons série.",
      "Configuration du routage entre les sous-réseaux et du relais DHCP avec IP Helper.",
      "Création de pools DHCP pour attribuer automatiquement leur configuration réseau aux clients.",
      "Configuration de Windows Server 2019 pour les services DHCP et Active Directory.",
      "Mise en place de stratégies de groupe (GPO) sur les postes clients et d'un répertoire de partage pour l'entreprise.",
      "Réalisation de tests de connectivité entre les postes clients et le serveur.",
      "Documentation de l'analyse des besoins, de la maquette, des configurations et des tests.",
    ],
    challenge:
      "Faire communiquer plusieurs services répartis sur des réseaux différents tout en centralisant l'adressage et l'administration des utilisateurs et des postes.",
    solution:
      "Construire une architecture segmentée reliée par des routeurs Cisco, puis configurer DHCP, le routage et le relais DHCP, ainsi que les services Active Directory et les GPO sous Windows Server.",
    result:
      "Réalisation d'une maquette réseau et d'une mise en œuvre avec le matériel Cisco disponible, accompagnées d'une documentation technique et de tests de communication.",
    status: "completed",
  },
  {
    id: "8",
    slug: "site-ecole-musique-symphonie-nomade",
    category: "course",
    title: "Site vitrine — La Symphonie Nomade",
    shortDesc:
      "Conception d'un site vitrine pour une école de musique associative proposant des cours accessibles à tous.",
    fullDesc:
      "Projet de formation autour de la création d'un site web statique pour La Symphonie Nomade, une école de musique associative fictive. Le cahier des charges et la maquette définissent l'identité du site, les informations de l'association et la présentation de ses enseignements. Les documents du projet comprennent également une arborescence et des ressources audio et visuelles.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap 5.3.8"],
    features: [
      "Présentation de l'association, de son engagement et de son identité.",
      "Mise en avant de trois enseignements : piano, chant et guitare.",
      "Présentation des cours avec leur tarif mensuel, leur durée et leur rythme hebdomadaire.",
      "Prévision d'un accès « Lire plus » pour consulter les informations détaillées de chaque cours et les places disponibles.",
      "Organisation des informations pratiques et des coordonnées de l'école.",
      "Préparation d'une maquette et d'une arborescence pour structurer le site.",
      "Utilisation de ressources visuelles et audio associées aux cours.",
    ],
    challenge:
      "Transformer le cahier des charges d'une école de musique en un site vitrine clair, accueillant et organisé, permettant de découvrir les cours et de trouver facilement les informations pratiques.",
    solution:
      "Définir l'identité et la structure du site à l'aide d'une maquette et d'une arborescence, puis préparer une réalisation web statique avec HTML, CSS, JavaScript et Bootstrap.",
    result:
      "Un projet de site vitrine documenté pour La Symphonie Nomade, avec une maquette, une structure de pages et des contenus prévus pour présenter l'association, ses cours et ses coordonnées.",
    status: "completed",
  },
  {
    id: "1",
    slug: "facilock",
    category: "course",
    title: "FaciLock",
    shortDesc:
      "Prototype de serrure connectée avec reconnaissance faciale sur Raspberry Pi 5 et interface de contrôle.",
    fullDesc:
      "Conception d'un prototype associant un Raspberry Pi 5, un programme Python d'analyse faciale et le câblage des éléments du système de serrure. Le projet comprend également une interface React destinée à compléter l'expérience de contrôle. Il permet de travailler sur l'intégration entre logiciel, matériel et interface utilisateur.",
    technologies: [
      "Python",
      "Raspberry Pi 5",
      "SSH",
      "React",
    ],
    features: [
      "Préparation et configuration du Raspberry Pi 5 pour le prototype.",
      "Développement en Python du traitement lié à la reconnaissance faciale.",
      "Câblage et intégration des éléments matériels du système de serrure.",
      "Développement d'une interface React associée au projet.",
      "Connexion et administration du Raspberry Pi à distance via SSH.",
    ],
    challenge:
      "Faire fonctionner ensemble un traitement de reconnaissance faciale, un ordinateur monocarte et les éléments matériels d'une serrure connectée.",
    solution:
      "Développer le traitement en Python sur Raspberry Pi 5, préparer le câblage du prototype et réaliser une interface React pour compléter le système.",
    result:
      "Un prototype de serrure connectée qui met en pratique l'intégration d'un traitement Python, d'un Raspberry Pi 5, d'une interface web et d'éléments matériels.",
    images: [
      {
        place: "header",
        src: "/images/facilock/prototype.webp",
        width: 1000,
        height: 1178,
        alt: "Boîtier du prototype FaciLock : écran allumé, Raspberry Pi, relais et câblage visibles derrière une vitre transparente.",
        caption: "Le prototype : écran, Raspberry Pi 5, relais et câblage",
      },
      {
        place: "result",
        src: "/images/facilock/application.webp",
        width: 1600,
        height: 742,
        alt: "Trois écrans de l’application mobile : déverrouillage de la porte, historique des notifications et personnes autorisées.",
        caption: "L’application mobile",
      },
      {
        place: "description",
        src: "/images/facilock/algorithme.webp",
        width: 1460,
        height: 1030,
        alt: "Schéma de l’algorithme : un code correct ou un visage reconnu ouvre la porte, sinon une notification est envoyée au propriétaire.",
        caption: "Le fonctionnement simplifié",
      },
      {
        place: "solution",
        src: "/images/facilock/cablage.webp",
        width: 1800,
        height: 1013,
        alt: "Schéma de câblage : Raspberry Pi 5 relié à l’écran, au bouton, au relais, à la ventouse électromagnétique et à la caméra ; Arduino Mega relié au digicode, à l’afficheur LCD et au module audio.",
        caption: "Le schéma de câblage",
      },
    ],
    status: "completed",
  },
  {
    id: "4",
    slug: "home-lab",
    category: "personal",
    title: "HomeLab",
    shortDesc:
      "Serveur personnel sous Proxmox : services Docker, domotique et automatisations, avec un accès distant sécurisé par VPN.",
    fullDesc:
      "Laboratoire informatique à domicile, pour pratiquer l'administration système et réseau sur du matériel réel. Refait de zéro en octobre 2026, il repose sur un serveur Proxmox VE dont une VM Debian fait tourner les services sous Docker : Home Assistant pour la domotique et Node-RED pour les automatisations. L'ensemble commande les lumières et les volets, alimente un tableau de bord sur une tablette murale et reste accessible de l'extérieur par le VPN Tailscale.",
    technologies: [
      "Proxmox VE",
      "Debian",
      "Docker",
      "Portainer",
      "Home Assistant",
      "Node-RED",
      "Tailscale",
      "ESPSomfy RTS",
      "Tuya",
      "ADB",
    ],
    features: [
      "Virtualisation : serveur Proxmox VE (Xeon E3-1241 v3, 16 Go de RAM, disque de 1 To) hébergeant une VM Debian 13 dédiée à Docker.",
      "Conteneurs : Home Assistant et Node-RED sous Docker, administrés avec Portainer.",
      "Accès distant : Tailscale installé sur la VM, qui annonce le réseau local (subnet router). Testé depuis un téléphone en 4G/5G, sans aucun port ouvert sur la box.",
      "Domotique : trois lampes Tuya et trois volets Somfy RTS commandés depuis Home Assistant, les volets grâce à un module ESP32 (ESPSomfy RTS).",
      "Tableau de bord sur tablette murale : heure, météo, cours du jour, agenda, musique, lumières et volets réunis sur un seul écran.",
      "Annonce vocale : les jours de cours, un flow Node-RED fait lire par un Google Home la date, la météo, les cours et l'agenda, 35 minutes avant le premier cours.",
      "Écran de la tablette éteint la nuit et rallumé le matin par ADB, avec une alerte si la liaison est perdue.",
      "Configuration du tableau de bord et flows Node-RED sauvegardés dans un dépôt GitHub.",
    ],
    planned: [
      "AdGuard Home : DNS du réseau local, avec blocage des publicités et des traqueurs.",
      "Sauvegardes automatiques des VM et NAS DIY de 5 × 1 To.",
      "Switch manageable, pare-feu dédié et segmentation du réseau en VLAN.",
      "Relevés des capteurs ESP32/SHT31 du projet de surveillance des filaments dans Home Assistant.",
    ],
    challenge:
      "Faire tourner sur un seul serveur, avec un budget limité, des services fiables et joignables à distance, sans exposer le réseau de la maison sur Internet.",
    solution:
      "Isoler les services dans une VM Debian sous Proxmox et les exécuter en conteneurs Docker. Centraliser la domotique dans Home Assistant, confier les automatisations à Node-RED et réserver l'accès distant au VPN Tailscale.",
    result:
      "Un HomeLab en service : tableau de bord sur tablette, annonce vocale les jours de cours, lumières et volets pilotés depuis Home Assistant, accès distant sécurisé. Prochaines étapes : AdGuard Home et les sauvegardes des VM.",
    github: "https://github.com/T0myto/Homelab",
    status: "completed",
  },
  {
    id: "2",
    slug: "somfy-rts",
    category: "personal",
    title: "Volets Domotiques",
    shortDesc:
      "Intégration de volets Somfy RTS à Home Assistant pour les piloter et automatiser leur fonctionnement.",
    fullDesc:
      "Développement d'un module autour d'un ESP32 pour relier des volets Somfy RTS à Home Assistant. Le projet associe la configuration du microcontrôleur, son intégration au système domotique et des scénarios Node-RED afin de commander les volets selon des conditions définies, comme l'heure.",
    technologies: [
      "Home Assistant",
      "Node-RED",
      "Somfy RTS",
      "ESP32",
      "Arduino IDE",
    ],
    features: [
      "Programmation de l'ESP32 avec l'Arduino IDE pour le prototype de commande.",
      "Intégration du système de volets dans Home Assistant.",
      "Création d'une commande virtuelle pour piloter les volets depuis le système domotique.",
      "Conception d'automatisations Node-RED, notamment selon l'heure.",
      "Expérimentation autour de la communication radio Somfy RTS dans le cadre du projet domotique.",
    ],
    challenge:
      "Ajouter le pilotage domotique et l'automatisation à des volets qui ne sont pas directement connectés au réseau.",
    solution:
      "Réaliser un prototype ESP32 relié à Home Assistant, puis utiliser Node-RED pour organiser les commandes et automatisations.",
    result:
      "Des volets Somfy RTS pilotables depuis Home Assistant et intégrés à des automatisations Node-RED.",
    status: "completed",
  },
  {
    id: "3",
    slug: "esp-div",
    category: "personal",
    title: "Prototype portable ESP32 — expérimentation radio",
    shortDesc:
      "Prototype électronique portable autour d'un ESP32, d'un écran tactile et d'antennes pour expérimenter les technologies radio.",
    fullDesc:
      "Prototype électronique portable construit autour d'un ESP32, d'antennes, d'une alimentation sur batterie et d'un écran tactile. Le projet sert de support à l'apprentissage de l'électronique embarquée et à l'exploration des technologies sans fil, dans un cadre de test qui ne perturbe pas les communications d'autres appareils.",
    technologies: [
      "ESP32",
      "Électronique",
      "Arduino IDE",
    ],
    features: [
      "Assemblage d'un prototype autour d'un ESP32 et de composants électroniques.",
      "Alimentation portable du prototype par batterie.",
      "Utilisation d'un écran tactile comme interface de commande et de retour d'état.",
      "Expérimentation et apprentissage autour des communications radio dans un environnement de test contrôlé.",
    ],
    challenge:
      "Assembler un prototype embarqué compact et rendre ses fonctions accessibles depuis une interface intégrée.",
    solution:
      "Associer un ESP32, des antennes, une alimentation sur batterie et un écran tactile dans un prototype électronique portable.",
    result:
      "Un prototype portable servant de support à l'expérimentation avec l'ESP32, l'électronique embarquée et les technologies radio, sans brouillage des réseaux.",
    status: "in-progress",
  },
  {
    id: "10",
    slug: "surveillance-temperature-humidite-filaments",
    category: "personal",
    title: "Surveillance de température et d'humidité des filaments",
    shortDesc:
      "Prototype IoT à ESP32 pour surveiller les conditions de stockage de filaments 3D dans deux compartiments.",
    fullDesc:
      "Conception et prototypage d'un système électronique embarqué dédié au suivi des conditions de conservation de filaments pour imprimante 3D. Un ESP32 lit deux capteurs SHT31, chacun placé dans un compartiment de stockage, et affiche les mesures de température et d'humidité en temps réel sur un écran OLED SSD1306. Le projet inclut la mise en œuvre et le diagnostic du bus I²C partagé par plusieurs périphériques.",
    technologies: [
      "ESP32",
      "Capteurs SHT31",
      "OLED SSD1306",
      "I²C",
      "Arduino IDE",
      "Breadboard",
      "Prototypage électronique",
    ],
    features: [
      "Mesure de la température et de l'humidité dans deux compartiments de stockage.",
      "Lecture de deux capteurs SHT31 avec le même ESP32.",
      "Affichage en temps réel des mesures sur un écran OLED SSD1306.",
      "Utilisation d'un bus I²C partagé entre plusieurs périphériques.",
      "Diagnostic des problèmes de communication et d'adressage I²C.",
      "Assemblage et test d'un prototype électronique sur breadboard.",
    ],
    challenge:
      "Lire plusieurs périphériques I²C sur un même système embarqué et obtenir des mesures fiables pour comparer les conditions dans deux compartiments.",
    solution:
      "Programmer l'ESP32 avec l'Arduino IDE pour interroger les deux capteurs SHT31, gérer leur communication sur le bus I²C et présenter les relevés sur un écran OLED SSD1306.",
    result:
      "Un prototype IoT qui mesure et affiche en temps réel la température et l'humidité de deux espaces de stockage, tout en mettant en pratique le diagnostic d'un bus I²C multi-périphériques.",
    status: "in-progress",
  },
  {
    id: "11",
    slug: "infrastructure-reseau-cakebio",
    category: "course",
    title: "Infrastructure réseau CakeBio",
    shortDesc:
      "Conception d'un réseau d'entreprise segmenté en VLAN avec simulation Packet Tracer et services Active Directory.",
    fullDesc:
      "Projet de formation consacré à l'infrastructure réseau de CakeBio, conçue, simulée puis mise en place. Trois réseaux distincts séparent la Production, le Marketing et le Commercial, avec un serveur placé dans le VLAN Commercial. Le travail a couvert la planification, le schéma réseau, le plan d'adressage, la simulation de la configuration des équipements et les tests, puis la mise en place des unités d'organisation et des répertoires avec Active Directory.",
    images: [
      {
        place: "description",
        src: "/images/cakebio/reseau.svg",
        width: 1260,
        height: 816,
        alt: "Schéma réseau de CakeBio : les VLAN Production et Marketing sont reliés au switch S_Prod puis au routeur R1. Le VLAN Commercial et le serveur S_CakeBio sont reliés à un second switch puis au routeur R0. Une liaison série relie les deux routeurs.",
        caption: "Le schéma du réseau, d’après la maquette Packet Tracer",
      },
      {
        place: "solution",
        src: "/images/cakebio/adressage.svg",
        width: 1260,
        height: 532,
        alt: "Plan d’adressage : Production 192.168.10.0, VLAN 10. Marketing 192.168.20.0, VLAN 20. Commercial 172.16.30.0, VLAN 30. Serveur S_CakeBio 172.16.30.1, VLAN 30. Ces réseaux ont le masque 255.255.255.0. Liaison série entre routeurs : 172.18.0.1, masque 255.255.255.252.",
        caption: "Le plan d’adressage",
      },
      {
        place: "solution",
        src: "/images/cakebio/arborescence.svg",
        width: 1260,
        height: 1238,
        alt: "Arborescence du domaine CakeBio.local : l’unité d’organisation UO_employés contient UO_Production, UO_Commercial et UO_Marketing. Chacune a un groupe de responsables, avec un dossier commun, et un groupe d’employés. Chaque utilisateur a un dossier personnel.",
        caption: "L’arborescence Active Directory et les dossiers réseau",
      },
      {
        place: "result",
        src: "/images/cakebio/gantt.svg",
        width: 1260,
        height: 796,
        alt: "Planning du 11 au 25 septembre 2026 : arborescence et maquette Packet Tracer le 11, mise en place physique, machines virtuelles, Active Directory et configuration du 18 au 25, documentation sur toute la durée.",
        caption: "Le planning du projet, du 11 au 25 septembre 2026",
      },
    ],
    technologies: [
      "Cisco Packet Tracer",
      "VLAN",
      "Adressage IPv4",
      "Routage",
      "DHCP",
      "Active Directory",
      "Switchs",
      "Routeurs",
    ],
    features: [
      "Segmentation du réseau en VLAN Production (10), Marketing (20) et Commercial (30).",
      "Définition des sous-réseaux IPv4 et du plan d'adressage des équipements.",
      "Conception de l'interconnexion des réseaux par des routeurs et une liaison série.",
      "Simulation de la configuration des switchs, des routeurs et du service DHCP dans Packet Tracer.",
      "Tests de communication entre les réseaux.",
      "Organisation du service Active Directory avec des unités d'organisation.",
      "Création et attribution de répertoires pour les utilisateurs ou services.",
      "Planification du projet et documentation des étapes de déploiement.",
    ],
    challenge:
      "Concevoir une infrastructure cohérente pour plusieurs services de l'entreprise, avec des réseaux séparés, une communication inter-VLAN et une administration centralisée.",
    solution:
      "Définir un plan d'adressage et une architecture segmentée en VLAN, les simuler dans Packet Tracer, puis organiser les comptes et répertoires à l'aide d'Active Directory.",
    result:
      "Infrastructure fonctionnelle, de la maquette Packet Tracer à la mise en place : les réseaux communiquent entre eux, le DHCP distribue les adresses et Active Directory gère les comptes et les dossiers. Le tout est documenté par un schéma réseau, un plan d'adressage et une arborescence.",
    status: "completed",
  },
  {
    id: "12",
    slug: "infrastructure-culture-sport-sequoia",
    category: "course",
    title: "Infrastructure Culture et Sport — Projet SEQUOIA",
    shortDesc:
      "Prototype d'une infrastructure segmentée et supervisée pour les services Culture et Sport d'un comité d'agglomération.",
    fullDesc:
      "Projet de PPE en équipe de quatre, commencé en décembre 2026 dans le cadre du BTS SIO SISR. Le contexte est fictif : l'infrastructure des services Culture et Sport d'un comité d'agglomération est devenue obsolète. La mission consiste à mettre en place un prototype qui respecte le cahier des charges : réseaux séparés par service, accès Wi-Fi pour les animateurs sportifs, routage OSPF, DMZ, filtrage des accès, domaine Active Directory et supervision. Le projet se termine par une démonstration du prototype en avril 2027.",
    technologies: [
      "OSPF",
      "VLAN",
      "ACL",
      "Windows Server 2019",
      "Active Directory",
      "Nagios",
      "DHCP",
      "DMZ",
      "Wi-Fi",
      "Serveur web",
    ],
    features: [
      "Segmentation logique prévue sur un switch central : Sport (192.168.10.0/24), Culture (192.168.20.0/24) et Informatique (192.168.30.0/24).",
      "Routage OSPF prévu entre deux routeurs : l'un relie les services, l'autre assure la liaison avec Internet, simulé par un routeur FAI.",
      "Accès à l'intranet en Wi-Fi prévu pour les tablettes des animateurs sportifs.",
      "Adressage dynamique prévu pour tous les postes.",
      "Règles de filtrage à définir : pas de communication entre les postes Sport et Culture, et aucune connexion TCP ouverte depuis Internet vers le réseau interne.",
      "Serveur web du comité à placer dans une DMZ, accessible depuis l'entreprise et depuis l'extérieur.",
      "Serveur web externe et poste de test à relier au routeur FAI pour vérifier les ACL.",
      "Domaine Active Directory AGGLO à organiser par service, avec des comptes individuels et un compte partagé pour chacun des services Sport et Culture.",
      "Supervision prévue avec Nagios du serveur Windows, du switch et du routeur.",
      "Documents à rendre : documentation technique, modes opératoires, plan de tests et schéma de l'infrastructure.",
    ],
    challenge:
      "Cloisonner les services et protéger le réseau interne tout en gardant accessibles l'intranet pour les agents mobiles et le serveur web du comité pour l'extérieur.",
    solution:
      "Séparer les services en réseaux distincts reliés par un routage OSPF, isoler le serveur web dans une DMZ, filtrer les échanges avec des ACL, centraliser les comptes dans Active Directory et superviser les équipements avec Nagios.",
    result:
      "Projet en cours. Le résultat attendu est un prototype fonctionnel, présenté lors d'une démonstration et accompagné de sa documentation.",
    status: "in-progress",
  },
];
