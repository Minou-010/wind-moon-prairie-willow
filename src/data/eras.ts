export type Domain = "vapeur" | "thermo" | "electro" | "passive" | "active";

export const domains: { id: Domain | "tous"; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "vapeur", label: "Vapeur" },
  { id: "thermo", label: "Thermodynamique" },
  { id: "electro", label: "Électrochimie" },
  { id: "passive", label: "Sûreté passive" },
  { id: "active", label: "Sûreté active" },
];

export type Era = {
  id: string;
  year: string;
  title: string;
  vehicle: string;
  domains: Domain[];
  kicker: string;
  summary: string;
  engine: string;
  safety: string;
  metrics: { label: string; value: string }[];
};

export const eras: Era[] = [
  {
    id: "cugnot",
    year: "1769",
    title: "Fardier de Cugnot",
    vehicle: "Chariot à vapeur",
    domains: ["vapeur", "passive"],
    kicker: "Cycle de Rankine primitif",
    summary:
      "Chaudière à vapeur saturée et piston alternatif : le travail utile est presque noyé par la condensation pariétale. L'engin roule, mais il ne dissipe ni la chaleur ni l'énergie cinétique.",
    engine:
      "Deux cylindres alimentés par une chaudière en cuivre placée à l'avant. La vapeur, proche de la saturation et sans surchauffe, se détend mal : le rendement thermique reste inférieur à un pour cent, très loin de la limite de Carnot. La pression n'est que de quelques dixièmes de mégapascal, la vitesse de l'ordre de 4 km/h.",
    safety:
      "Aucun frein dissipatif, aucune cellule. La masse d'eau et de métal porte sur la roue directrice unique : le moment d'inertie est élevé, le braquage imprévisible. La tradition attribue au second fardier un choc contre un mur — premier récit d'un accident où la structure ne protège personne, parce qu'il n'y a pas de structure.",
    metrics: [
      { label: "Fluide", value: "Vapeur saturée" },
      { label: "Rendement", value: "< 1 %" },
      { label: "Allure", value: "~ 4 km/h" },
    ],
  },
  {
    id: "benz",
    year: "1886",
    title: "Benz Patent-Motorwagen",
    vehicle: "Tricycle à combustion",
    domains: ["thermo", "passive"],
    kicker: "Cycle d'Otto monocylindre",
    summary:
      "Le travail ne vient plus d'une chaudière mais d'une combustion interne. Le mélange reste empirique, le couple est pulsé, et le conducteur est encore l'élément déformable.",
    engine:
      "Monocylindre quatre temps, cylindrée d'environ 954 cm³, puissance voisine de 0,55 kW (0,75 ch) vers 400 tr/min. Carburateur de surface, allumage électrique naissant, volant d'inertie pour lisser un couple encore discontinu. On quitte Rankine pour Otto : la compression précède l'inflammation, mais le rapport volumétrique est modeste et le rendement plafonne autour de quelques pour cent à une dizaine.",
    safety:
      "Frein à sabot sur la poulie de transmission. Châssis tubulaire ouvert, sans absorption programmée. En cas de choc, l'énergie cinétique — encore faible, mais déjà ½mv² — traverse le conducteur. La sûreté passive n'a pas de nom : elle est l'absence de tout intermédiaire entre l'obstacle et le corps.",
    metrics: [
      { label: "Cycle", value: "Otto, 4 temps" },
      { label: "Puissance", value: "~ 0,55 kW" },
      { label: "Cylindrée", value: "954 cm³" },
    ],
  },
  {
    id: "ford-t",
    year: "1908",
    title: "Ford Modèle T",
    vehicle: "Berline de série",
    domains: ["thermo", "passive"],
    kicker: "Quatre cylindres, boîte épicycloïdale",
    summary:
      "La thermodynamique quitte l'atelier pour la chaîne de montage. Le moteur devient une pièce de fonderie ; la sauvegarde des corps, elle, n'est pas encore industrialisée.",
    engine:
      "Quatre cylindres en ligne, environ 2,9 L et 15 kW, allumage par magnéto, refroidissement par thermosiphon. La boîte planétaire remplace les engrenages glissants : la cinématique de transmission se standardise. Le rendement thermique gagne avec la régularité du cycle, pas avec une révolution du principe — on est toujours dans Otto, mieux usiné, mieux reproduit.",
    safety:
      "Freins agissant sur la transmission, essieux rigides, châssis échelle. L'habitacle n'est pas une cellule de survie. À mesure que la masse et la vitesse croissent, ½mv² devient un problème de santé publique que la tôle décorative ne sait pas traiter.",
    metrics: [
      { label: "Architecture", value: "4 cylindres" },
      { label: "Puissance", value: "~ 15 kW" },
      { label: "Cylindrée", value: "2,9 L" },
    ],
  },
  {
    id: "ds",
    year: "1955",
    title: "Citroën DS 19",
    vehicle: "Berline oléopneumatique",
    domains: ["thermo", "active"],
    kicker: "Azote, fluide, haute pression",
    summary:
      "La caisse ne subit plus la route : un gaz compressible et un fluide incompressible filtrent les fréquences et tiennent l'assiette. Le freinage devient un circuit, plus seulement un levier.",
    engine:
      "Quatre cylindres d'environ 1,9 L, proche de 55 kW, en porte-à-faux avant. Le cycle thermique n'est pas l'exploit. L'exploit est une pompe haute pression commune à la suspension, à la direction et aux freins : une seule source d'énergie hydraulique couple la dynamique du véhicule. L'azote joue le rôle de ressort ; l'huile, celui de force.",
    safety:
      "Disques avant, centre de gravité bas, voie large, décélération modulée par la pression et non par la seule force du pied. C'est de la sûreté active : éviter la perte de cap avant le choc. La sûreté passive, elle, s'écrit ailleurs — zones de déformation de Béla Barényi, ceinture à trois points de Nils Bohlin en 1959 — et la DS n'en est que le contemporain aérodynamique.",
    metrics: [
      { label: "Liaison sol", value: "Oléopneumatique" },
      { label: "Puissance", value: "~ 55 kW" },
      { label: "Freins", value: "Disques HP" },
    ],
  },
  {
    id: "asservi",
    year: "1978–1995",
    title: "Ère des asservissements",
    vehicle: "Classe S, Bosch, Volvo",
    domains: ["thermo", "passive", "active"],
    kicker: "ABS, airbag, lambda, ESP",
    summary:
      "La sûreté quitte la seule tôle pour la boucle fermée. Des capteurs mesurent le glissement, le lacet, l'oxygène des gaz — et des actionneurs corrigent avant que le pneumatique ou le corps n'atteignent leur limite.",
    engine:
      "L'injection électronique et la sonde lambda amènent le mélange vers la stœchiométrie, λ = 1, condition du catalyseur trois voies : oxyder CO et hydrocarbures, réduire les NOx. Le moteur à allumage commandé devient un réacteur chimique asservi, plus seulement une machine à détente. Le Diesel, branche à allumage par compression, suit sa propre voie de pression et de particules — hors de cette maquette, pas hors de l'histoire.",
    safety:
      "1978 : ABS Bosch sur la Mercedes Classe S, pour empêcher le blocage et garder un moment de lacet dirigeable. 1981 : airbag, qui gère l'impulsion transmise au thorax et au crâne. 1995 : ESP, boucle sur la vitesse de lacet qui freine une roue pour créer un moment correcteur avant la saturation du pneu. Le critère HIC quantifie enfin le traumatisme crânien au lieu de le raconter. Passive et active cessent d'être des métaphores.",
    metrics: [
      { label: "Mélange", value: "λ → 1" },
      { label: "Boucles", value: "ABS · ESP" },
      { label: "Choc", value: "HIC, airbag" },
    ],
  },
  {
    id: "roadster",
    year: "2026",
    title: "Tesla Roadster",
    vehicle: "Génération dévoilée",
    domains: ["electro", "passive", "active"],
    kicker: "Électrochimie et couple vectoriel",
    summary:
      "La batterie devient structure, le couple existe à vitesse nulle, et la limite n'est plus le piston : c'est l'adhérence, la thermique des cellules, et le droit.",
    engine:
      "Deux machines électriques arrière, chacune avec son onduleur, sans différentiel mécanique : le couple est vectorisé d'une roue à l'autre. Architecture annoncée entre 800 et 1 000 V, pack d'environ 150 kWh en cellules 4680 prévues pour la puissance soutenue, recharge déclarée jusqu'à 500 kW. Au-delà de 1 MW sur les versions hautes — chiffre de constructeur, pas un procès-verbal. Le rendement de la chaîne électromécanique, machines et onduleurs, vise un ordre de grandeur proche de 90 %, sans rapport avec le cycle de Carnot d'un moteur thermique. Des tuyères à gaz froid, héritées du spatial, existent comme appoint aérodynamique et propulsif : elles ne remplacent pas la traction électrique, et leur usage routier est juridiquement borné.",
    safety:
      "Châssis aluminium et fibre de carbone, direction et freinage by-wire, disques carbone-céramique, appui aérodynamique et, sur certaines versions, aspiration de type effet de sol. La sûreté active est une boucle de couple et de frein, plus une vision extérieure. La sûreté passive doit en plus contenir un risque que l'essence ne posait pas sous cette forme : l'emballement thermique d'une cellule. Le BMS isole, la structure compartimente. Production visée en 2028 : rien de tout ceci n'est encore une homologation.",
    metrics: [
      { label: "Tension", value: "800–1 000 V" },
      { label: "Pack", value: "~ 150 kWh" },
      { label: "Puissance", value: "> 1 MW déclaré" },
    ],
  },
];

export const yieldCurve: { an: string; nom: string; rendement: number; surete: number }[] = [
  { an: "1769", nom: "Cugnot", rendement: 1, surete: 1 },
  { an: "1886", nom: "Benz", rendement: 8, surete: 2 },
  { an: "1908", nom: "Ford T", rendement: 15, surete: 2 },
  { an: "1955", nom: "DS", rendement: 25, surete: 4 },
  { an: "1995", nom: "ESP", rendement: 32, surete: 7 },
  { an: "2026", nom: "Roadster", rendement: 90, surete: 8 },
];

export const disciplines: { title: string; text: string }[] = [
  {
    title: "Thermodynamique",
    text: "Cycles de Rankine et d'Otto, rendement, stœchiométrie, λ = 1. Ce que le fluide peut convertir, et ce qu'il perd en chaleur.",
  },
  {
    title: "Cinématique",
    text: "Lacet, dérive, adhérence du pneumatique, vectorisation du couple. La trajectoire est une équation avant d'être un volant.",
  },
  {
    title: "Électrochimie",
    text: "Densité énergétique, résistance interne, emballement thermique. La cellule est un réacteur que l'on charge et que l'on doit contenir.",
  },
  {
    title: "Biomécanique",
    text: "Critère HIC, décélération thoracique, ceinture, prétension. Le corps a des limites que la tôle doit rencontrer avant lui.",
  },
  {
    title: "Automatique",
    text: "Boucles ABS et ESP, by-wire, capteurs de lacet. Mesurer, comparer à une consigne, agir avant la saturation.",
  },
];
