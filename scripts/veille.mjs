// Collecte de la veille : lit les flux publics et écrit public/veille.json.
// Lancé par `npm run veille`, et par GitHub Actions avant chaque publication.
// Si une source ne répond pas, ses entrées de la dernière version en ligne sont gardées.
import { readFile, writeFile } from "node:fs/promises";

const OUTPUT = new URL("../public/veille.json", import.meta.url);
const PUBLISHED = "https://portfolio.tom-maudet.fr/veille.json";
const NVD = "https://services.nvd.nist.gov/rest/json/cves/2.0";
const KEV =
  "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";

const DAY = 24 * 60 * 60 * 1000;
const NEWS_DAYS = 14;
const CVE_DAYS = 7;
const EXPLOITED_DAYS = 30;
const MAX_NEWS_PER_SOURCE = 30;
const MIN_SCORE = 8;

const newsFeeds = [
  { name: "IT-Connect", url: "https://www.it-connect.fr/feed/" },
  {
    name: "Le Monde Informatique",
    url: "https://www.lemondeinformatique.fr/flux-rss/thematique/toutes-les-actualites/rss.xml",
  },
  { name: "LeMagIT", url: "https://www.lemagit.fr/rss/ContentSyndication.xml" },
  { name: "Next", url: "https://next.ink/feed/" },
];

const certFeeds = [
  { kind: "alerte", max: 10, url: "https://www.cert.ssi.gouv.fr/alerte/feed/" },
  { kind: "avis", max: 40, url: "https://www.cert.ssi.gouv.fr/avis/feed/" },
];

const ignoredCategories = /publicité|guide d'achat|sciences et espace|flock/i;

// Le premier thème qui correspond est retenu, d'où l'ordre.
const topics = [
  [
    "Cybersécurité",
    /cyber|sécurité|securite|faille|vulnérab|\bcve\b|ransomware|rançon|malware|phishing|hameçon|pirat|hacker|compromission|fuite de données|vols? de données|zero-day|botnet|chiffrement|\brssi\b/i,
  ],
  [
    "Réseaux",
    /réseau(?!x? socia)|\bwi-?fi\b|\bvpn\b|\bdns\b|\bfibre\b|\b5g\b|\b6g\b|routeur|\bswitch|cisco|fortinet|juniper|ubiquiti|télécom|\bipv6\b|\bsd-wan\b|\bbgp\b|câbles? sous-marin/i,
  ],
  [
    "IA",
    /\bia\b|intelligence artificielle|openai|chatgpt|anthropic|claude|gemini|mistral|\bllm\b|copilot|\bgpu\b|nvidia/i,
  ],
  [
    "Cloud & virtualisation",
    /cloud|virtualis|vmware|proxmox|hyper-v|nutanix|docker|kubernetes|conteneur|\baws\b|azure|datacenter|data center|\bovh|stockage|sauvegarde/i,
  ],
  [
    "Systèmes",
    /windows|linux|debian|ubuntu|red hat|macos|serveur|active directory|powershell|microsoft 365|exchange|\bbios\b|\buefi\b|open source|logiciel - os/i,
  ],
];

// Éditeurs présents dans une infrastructure d'entreprise : seules leurs failles sont suivies,
// en plus de celles déjà exploitées.
const infrastructureVendors =
  /microsoft|cisco|fortinet|palo ?alto|juniper|\bhpe?\b|hewlett|aruba|ruckus|commscope|ubiquiti|ubnt|mikrotik|netgear|tp-?link|zyxel|vmware|broadcom|citrix|netscaler|proxmox|nutanix|veeam|synology|qnap|truenas|\bdell\b|lenovo|supermicro|red ?hat|debian|canonical|ubuntu|suse|\blinux\b|openssh|openssl|openbsd|\bisc\b|samba|apache (?:http|tomcat)|nginx|\bf5\b|docker|kubernetes|portainer|grafana|zabbix|glpi|centreon|nagios|elastic|home ?assistant|home-assistant|node-?red|pi-?hole|tailscale|wireguard|openvpn|strongswan|pfsense|netgate|opnsense|stormshield|sophos|watchguard|sonicwall|check ?point|ivanti|solarwinds|n-able|mitel|yealink|postgresql|mariadb|mysql|oracle|php group|webmin|\bminio\b|openstack/i;

const weaknesses = {
  "CWE-20": "Validation des entrées insuffisante",
  "CWE-22": "Traversée de répertoires",
  "CWE-59": "Suivi de lien non sécurisé",
  "CWE-74": "Injection",
  "CWE-77": "Injection de commandes",
  "CWE-78": "Injection de commandes système",
  "CWE-79": "Script intersite (XSS)",
  "CWE-89": "Injection SQL",
  "CWE-94": "Injection de code",
  "CWE-95": "Injection de code",
  "CWE-119": "Corruption de mémoire",
  "CWE-120": "Débordement de tampon",
  "CWE-121": "Débordement de pile",
  "CWE-122": "Débordement de tas",
  "CWE-125": "Lecture hors limites",
  "CWE-190": "Débordement d'entier",
  "CWE-200": "Fuite d'informations",
  "CWE-269": "Gestion des privilèges incorrecte",
  "CWE-284": "Contrôle d'accès incorrect",
  "CWE-287": "Contournement d'authentification",
  "CWE-288": "Contournement d'authentification",
  "CWE-295": "Validation de certificat incorrecte",
  "CWE-306": "Authentification manquante",
  "CWE-321": "Clé cryptographique codée en dur",
  "CWE-347": "Vérification de signature incorrecte",
  "CWE-352": "Requête intersite forgée (CSRF)",
  "CWE-362": "Accès concurrent",
  "CWE-400": "Épuisement de ressources",
  "CWE-416": "Utilisation de mémoire libérée",
  "CWE-434": "Envoi de fichier non contrôlé",
  "CWE-476": "Déréférencement de pointeur nul",
  "CWE-502": "Désérialisation non sécurisée",
  "CWE-611": "Entité XML externe (XXE)",
  "CWE-639": "Contournement d'autorisation",
  "CWE-770": "Allocation de ressources sans limite",
  "CWE-787": "Écriture hors limites",
  "CWE-798": "Identifiants codés en dur",
  "CWE-843": "Confusion de type",
  "CWE-862": "Autorisation manquante",
  "CWE-863": "Autorisation incorrecte",
  "CWE-918": "Requête forgée côté serveur (SSRF)",
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function download(url, attempts = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "veille-rss/1.0" },
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      if (attempt === attempts) throw error;
      await wait(attempt * 8000);
    }
  }
}

const namedEntities = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", laquo: "«", raquo: "»",
  rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", ndash: "–", mdash: "—",
  eacute: "é", egrave: "è", ecirc: "ê", agrave: "à", acirc: "â", ccedil: "ç", ocirc: "ô",
  icirc: "î", ucirc: "û", ugrave: "ù", euml: "ë", iuml: "ï", Eacute: "É", Agrave: "À",
  oelig: "œ", euro: "€",
};

function cleanText(raw) {
  const decode = (text) =>
    text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, decimal, name) => {
      if (name) return namedEntities[name] ?? match;
      const code = hex ? parseInt(hex, 16) : Number(decimal);
      return code <= 0x10ffff ? String.fromCodePoint(code) : "";
    });
  // Deux passes : certains flux encodent leurs titres deux fois.
  return decode(decode(raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")))
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseFeed(xml) {
  const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/g)].map(([item]) => {
    const head = item.replace(/<(content:encoded|body)>[\s\S]*?<\/\1>/g, "");
    const tag = (name) =>
      cleanText(head.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? "");
    return {
      title: tag("title"),
      url: tag("link"),
      time: Date.parse(tag("pubDate")),
      categories: [...head.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/g)].map((m) =>
        cleanText(m[1]),
      ),
    };
  });
  const valid = items.filter(
    (item) => item.title && /^https:\/\//.test(item.url) && Number.isFinite(item.time),
  );
  if (valid.length === 0) throw new Error("aucun article lisible dans le flux");
  return valid.sort((a, b) => b.time - a.time);
}

async function collectNews(feed) {
  const oldest = Date.now() - NEWS_DAYS * DAY;
  return parseFeed(await download(feed.url))
    .filter((item) => item.time > oldest && !item.categories.some((c) => ignoredCategories.test(c)))
    .slice(0, MAX_NEWS_PER_SOURCE)
    .map((item) => {
      // Le titre décide d'abord ; les catégories du média servent de secours.
      const find = (text) => topics.find(([, pattern]) => pattern.test(text))?.[0];
      return {
        title: item.title.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, ""),
        url: item.url,
        source: feed.name,
        date: new Date(item.time).toISOString(),
        topic: find(item.title) ?? find(item.categories.join(" ")) ?? "Autres",
      };
    });
}

async function collectCert(feed) {
  return parseFeed(await download(feed.url))
    .slice(0, feed.max)
    .map((item) => ({
      kind: feed.kind,
      ref: item.url.match(/CERTFR-\d{4}-\w{3}-\d+/)?.[0] ?? "",
      title: item.title.replace(/\s*\(\d{1,2}(?:er)? \S+ \d{4}\)$/, ""),
      url: item.url,
      date: new Date(item.time).toISOString(),
    }));
}

const nvdDate = (time) => new Date(time).toISOString().replace("Z", "");

async function queryNvd(query) {
  const found = [];
  for (let total = 1; found.length < total; ) {
    if (found.length > 0) await wait(6000); // Rythme demandé par NVD sans clé d'API.
    const page = JSON.parse(
      await download(`${NVD}?${query}&resultsPerPage=2000&startIndex=${found.length}`),
    );
    if (page.vulnerabilities.length === 0) break;
    total = page.totalResults;
    found.push(...page.vulnerabilities.map((entry) => entry.cve));
  }
  return found;
}

function readScore(cve) {
  for (const key of ["cvssMetricV31", "cvssMetricV30", "cvssMetricV40"]) {
    const metrics = cve.metrics?.[key];
    if (!metrics?.length) continue;
    const { baseScore, version } = (metrics.find((m) => m.type === "Primary") ?? metrics[0]).cvssData;
    return { score: baseScore, cvss: version };
  }
  return { score: null, cvss: null };
}

function productName(vendor, product) {
  const known = (value) => value && !/^(n\/a|unknown|undefined|-)$/i.test(value);
  if (!known(product)) return "";
  if (!known(vendor)) return product;
  const brand = vendor.replace(/,? (?:systems,? inc|inc|gmbh|ltd|llc|corporation|software foundation)\b\.?/i, "");
  return product.toLowerCase().startsWith(brand.toLowerCase()) ? product : `${brand} ${product}`;
}

function readProduct(cve) {
  return (
    (cve.affected ?? [])
      .flatMap((entry) => entry.affectedData ?? [])
      .map((entry) => productName(entry.vendor, entry.product))
      .find(Boolean) ?? ""
  );
}

async function collectCves() {
  const now = Date.now();
  // hasKev renvoie aussi les failles anciennes, pour avoir le score de toutes celles exploitées.
  const [kevText, recent, everExploited] = await Promise.all([
    download(KEV),
    queryNvd(`pubStartDate=${nvdDate(now - CVE_DAYS * DAY)}&pubEndDate=${nvdDate(now)}`),
    queryNvd("hasKev"),
  ]);
  const kev = JSON.parse(kevText).vulnerabilities;
  const exploited = new Map(
    kev
      .filter((entry) => Date.parse(entry.dateAdded) > now - EXPLOITED_DAYS * DAY)
      .map((entry) => [entry.cveID, entry]),
  );

  const details = new Map([...recent, ...everExploited].map((cve) => [cve.id, cve]));

  const ids = new Set([...recent.map((cve) => cve.id), ...exploited.keys()]);
  const entries = [...ids].filter((id) => details.get(id)?.vulnStatus !== "Rejected").map((id) => {
    const cve = details.get(id) ?? {};
    const known = exploited.get(id);
    const cwes = [
      ...(cve.weaknesses ?? []).flatMap((w) => w.description.map((d) => d.value)),
      ...(known?.cwes ?? []),
    ];
    const product = known ? productName(known.vendorProject, known.product) : readProduct(cve);
    return {
      id,
      product,
      weakness: weaknesses[cwes.find((cwe) => weaknesses[cwe])] ?? "",
      ...readScore(cve),
      date: known ? `${known.dateAdded}T00:00:00.000Z` : `${cve.published}Z`,
      exploited: Boolean(known),
      ransomware: known?.knownRansomwareCampaignUse === "Known",
    };
  });

  const kept = entries.filter(
    (entry) =>
      entry.exploited || (infrastructureVendors.test(entry.product) && entry.score >= MIN_SCORE),
  );
  if (kept.length === 0) throw new Error("aucune CVE retenue");
  return kept.sort((a, b) => b.date.localeCompare(a.date));
}

async function readPrevious() {
  try {
    return JSON.parse(await download(PUBLISHED, 1));
  } catch {
    return JSON.parse(await readFile(OUTPUT, "utf8").catch(() => "{}"));
  }
}

const previous = await readPrevious();
const now = new Date().toISOString();
const sources = [];

async function collect(name, run, fallback) {
  try {
    const entries = await run();
    sources.push({ name, updatedAt: now, ok: true });
    console.log(`${name} : ${entries.length} entrées`);
    return entries;
  } catch (error) {
    const updatedAt = previous.sources?.find((source) => source.name === name)?.updatedAt ?? null;
    sources.push({ name, updatedAt, ok: false });
    console.log(`::warning::Veille, ${name} indisponible (${error.message}), anciennes données gardées`);
    return fallback ?? [];
  }
}

const [news, cert, cves] = await Promise.all([
  Promise.all(
    newsFeeds.map((feed) =>
      collect(
        feed.name,
        () => collectNews(feed),
        previous.news?.filter((item) => item.source === feed.name),
      ),
    ),
  ),
  Promise.all(
    certFeeds.map((feed) =>
      collect(
        `CERT-FR (${feed.kind === "alerte" ? "alertes" : "avis"})`,
        () => collectCert(feed),
        previous.cert?.filter((item) => item.kind === feed.kind),
      ),
    ),
  ),
  collect("NVD et CISA KEV", collectCves, previous.cves),
]);

const byDate = (a, b) => b.date.localeCompare(a.date);
const result = {
  generatedAt: now,
  sources: sources.sort((a, b) => a.name.localeCompare(b.name)),
  news: news.flat().sort(byDate),
  cert: cert.flat().sort(byDate),
  cves,
};
await writeFile(OUTPUT, `${JSON.stringify(result, null, 1)}\n`);
