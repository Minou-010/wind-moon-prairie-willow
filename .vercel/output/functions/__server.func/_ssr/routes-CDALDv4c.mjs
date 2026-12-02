import { i as __toESM } from "../_runtime.mjs";
import { m as require_react, p as require_jsx_runtime } from "../_libs/@react-three/fiber+[...].mjs";
import { a as ChevronLeft, i as ChevronRight, r as Menu, t as X } from "../_libs/lucide-react.mjs";
import { a as CartesianGrid, c as Tooltip, i as Line, n as YAxis, o as Bar, r as XAxis, s as ResponsiveContainer, t as ComposedChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CDALDv4c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var domains = [
	{
		id: "tous",
		label: "Tous"
	},
	{
		id: "vapeur",
		label: "Vapeur"
	},
	{
		id: "thermo",
		label: "Thermodynamique"
	},
	{
		id: "electro",
		label: "Électrochimie"
	},
	{
		id: "passive",
		label: "Sûreté passive"
	},
	{
		id: "active",
		label: "Sûreté active"
	}
];
var eras = [
	{
		id: "cugnot",
		year: "1769",
		title: "Fardier de Cugnot",
		vehicle: "Chariot à vapeur",
		domains: ["vapeur", "passive"],
		kicker: "Cycle de Rankine primitif",
		summary: "Chaudière à vapeur saturée et piston alternatif : le travail utile est presque noyé par la condensation pariétale. L'engin roule, mais il ne dissipe ni la chaleur ni l'énergie cinétique.",
		engine: "Deux cylindres alimentés par une chaudière en cuivre placée à l'avant. La vapeur, proche de la saturation et sans surchauffe, se détend mal : le rendement thermique reste inférieur à un pour cent, très loin de la limite de Carnot. La pression n'est que de quelques dixièmes de mégapascal, la vitesse de l'ordre de 4 km/h.",
		safety: "Aucun frein dissipatif, aucune cellule. La masse d'eau et de métal porte sur la roue directrice unique : le moment d'inertie est élevé, le braquage imprévisible. La tradition attribue au second fardier un choc contre un mur — premier récit d'un accident où la structure ne protège personne, parce qu'il n'y a pas de structure.",
		metrics: [
			{
				label: "Fluide",
				value: "Vapeur saturée"
			},
			{
				label: "Rendement",
				value: "< 1 %"
			},
			{
				label: "Allure",
				value: "~ 4 km/h"
			}
		]
	},
	{
		id: "benz",
		year: "1886",
		title: "Benz Patent-Motorwagen",
		vehicle: "Tricycle à combustion",
		domains: ["thermo", "passive"],
		kicker: "Cycle d'Otto monocylindre",
		summary: "Le travail ne vient plus d'une chaudière mais d'une combustion interne. Le mélange reste empirique, le couple est pulsé, et le conducteur est encore l'élément déformable.",
		engine: "Monocylindre quatre temps, cylindrée d'environ 954 cm³, puissance voisine de 0,55 kW (0,75 ch) vers 400 tr/min. Carburateur de surface, allumage électrique naissant, volant d'inertie pour lisser un couple encore discontinu. On quitte Rankine pour Otto : la compression précède l'inflammation, mais le rapport volumétrique est modeste et le rendement plafonne autour de quelques pour cent à une dizaine.",
		safety: "Frein à sabot sur la poulie de transmission. Châssis tubulaire ouvert, sans absorption programmée. En cas de choc, l'énergie cinétique — encore faible, mais déjà ½mv² — traverse le conducteur. La sûreté passive n'a pas de nom : elle est l'absence de tout intermédiaire entre l'obstacle et le corps.",
		metrics: [
			{
				label: "Cycle",
				value: "Otto, 4 temps"
			},
			{
				label: "Puissance",
				value: "~ 0,55 kW"
			},
			{
				label: "Cylindrée",
				value: "954 cm³"
			}
		]
	},
	{
		id: "ford-t",
		year: "1908",
		title: "Ford Modèle T",
		vehicle: "Berline de série",
		domains: ["thermo", "passive"],
		kicker: "Quatre cylindres, boîte épicycloïdale",
		summary: "La thermodynamique quitte l'atelier pour la chaîne de montage. Le moteur devient une pièce de fonderie ; la sauvegarde des corps, elle, n'est pas encore industrialisée.",
		engine: "Quatre cylindres en ligne, environ 2,9 L et 15 kW, allumage par magnéto, refroidissement par thermosiphon. La boîte planétaire remplace les engrenages glissants : la cinématique de transmission se standardise. Le rendement thermique gagne avec la régularité du cycle, pas avec une révolution du principe — on est toujours dans Otto, mieux usiné, mieux reproduit.",
		safety: "Freins agissant sur la transmission, essieux rigides, châssis échelle. L'habitacle n'est pas une cellule de survie. À mesure que la masse et la vitesse croissent, ½mv² devient un problème de santé publique que la tôle décorative ne sait pas traiter.",
		metrics: [
			{
				label: "Architecture",
				value: "4 cylindres"
			},
			{
				label: "Puissance",
				value: "~ 15 kW"
			},
			{
				label: "Cylindrée",
				value: "2,9 L"
			}
		]
	},
	{
		id: "ds",
		year: "1955",
		title: "Citroën DS 19",
		vehicle: "Berline oléopneumatique",
		domains: ["thermo", "active"],
		kicker: "Azote, fluide, haute pression",
		summary: "La caisse ne subit plus la route : un gaz compressible et un fluide incompressible filtrent les fréquences et tiennent l'assiette. Le freinage devient un circuit, plus seulement un levier.",
		engine: "Quatre cylindres d'environ 1,9 L, proche de 55 kW, en porte-à-faux avant. Le cycle thermique n'est pas l'exploit. L'exploit est une pompe haute pression commune à la suspension, à la direction et aux freins : une seule source d'énergie hydraulique couple la dynamique du véhicule. L'azote joue le rôle de ressort ; l'huile, celui de force.",
		safety: "Disques avant, centre de gravité bas, voie large, décélération modulée par la pression et non par la seule force du pied. C'est de la sûreté active : éviter la perte de cap avant le choc. La sûreté passive, elle, s'écrit ailleurs — zones de déformation de Béla Barényi, ceinture à trois points de Nils Bohlin en 1959 — et la DS n'en est que le contemporain aérodynamique.",
		metrics: [
			{
				label: "Liaison sol",
				value: "Oléopneumatique"
			},
			{
				label: "Puissance",
				value: "~ 55 kW"
			},
			{
				label: "Freins",
				value: "Disques HP"
			}
		]
	},
	{
		id: "asservi",
		year: "1978–1995",
		title: "Ère des asservissements",
		vehicle: "Classe S, Bosch, Volvo",
		domains: [
			"thermo",
			"passive",
			"active"
		],
		kicker: "ABS, airbag, lambda, ESP",
		summary: "La sûreté quitte la seule tôle pour la boucle fermée. Des capteurs mesurent le glissement, le lacet, l'oxygène des gaz — et des actionneurs corrigent avant que le pneumatique ou le corps n'atteignent leur limite.",
		engine: "L'injection électronique et la sonde lambda amènent le mélange vers la stœchiométrie, λ = 1, condition du catalyseur trois voies : oxyder CO et hydrocarbures, réduire les NOx. Le moteur à allumage commandé devient un réacteur chimique asservi, plus seulement une machine à détente. Le Diesel, branche à allumage par compression, suit sa propre voie de pression et de particules — hors de cette maquette, pas hors de l'histoire.",
		safety: "1978 : ABS Bosch sur la Mercedes Classe S, pour empêcher le blocage et garder un moment de lacet dirigeable. 1981 : airbag, qui gère l'impulsion transmise au thorax et au crâne. 1995 : ESP, boucle sur la vitesse de lacet qui freine une roue pour créer un moment correcteur avant la saturation du pneu. Le critère HIC quantifie enfin le traumatisme crânien au lieu de le raconter. Passive et active cessent d'être des métaphores.",
		metrics: [
			{
				label: "Mélange",
				value: "λ → 1"
			},
			{
				label: "Boucles",
				value: "ABS · ESP"
			},
			{
				label: "Choc",
				value: "HIC, airbag"
			}
		]
	},
	{
		id: "roadster",
		year: "2026",
		title: "Tesla Roadster",
		vehicle: "Génération dévoilée",
		domains: [
			"electro",
			"passive",
			"active"
		],
		kicker: "Électrochimie et couple vectoriel",
		summary: "La batterie devient structure, le couple existe à vitesse nulle, et la limite n'est plus le piston : c'est l'adhérence, la thermique des cellules, et le droit.",
		engine: "Deux machines électriques arrière, chacune avec son onduleur, sans différentiel mécanique : le couple est vectorisé d'une roue à l'autre. Architecture annoncée entre 800 et 1 000 V, pack d'environ 150 kWh en cellules 4680 prévues pour la puissance soutenue, recharge déclarée jusqu'à 500 kW. Au-delà de 1 MW sur les versions hautes — chiffre de constructeur, pas un procès-verbal. Le rendement de la chaîne électromécanique, machines et onduleurs, vise un ordre de grandeur proche de 90 %, sans rapport avec le cycle de Carnot d'un moteur thermique. Des tuyères à gaz froid, héritées du spatial, existent comme appoint aérodynamique et propulsif : elles ne remplacent pas la traction électrique, et leur usage routier est juridiquement borné.",
		safety: "Châssis aluminium et fibre de carbone, direction et freinage by-wire, disques carbone-céramique, appui aérodynamique et, sur certaines versions, aspiration de type effet de sol. La sûreté active est une boucle de couple et de frein, plus une vision extérieure. La sûreté passive doit en plus contenir un risque que l'essence ne posait pas sous cette forme : l'emballement thermique d'une cellule. Le BMS isole, la structure compartimente. Production visée en 2028 : rien de tout ceci n'est encore une homologation.",
		metrics: [
			{
				label: "Tension",
				value: "800–1 000 V"
			},
			{
				label: "Pack",
				value: "~ 150 kWh"
			},
			{
				label: "Puissance",
				value: "> 1 MW déclaré"
			}
		]
	}
];
var yieldCurve = [
	{
		an: "1769",
		nom: "Cugnot",
		rendement: 1,
		surete: 1
	},
	{
		an: "1886",
		nom: "Benz",
		rendement: 8,
		surete: 2
	},
	{
		an: "1908",
		nom: "Ford T",
		rendement: 15,
		surete: 2
	},
	{
		an: "1955",
		nom: "DS",
		rendement: 25,
		surete: 4
	},
	{
		an: "1995",
		nom: "ESP",
		rendement: 32,
		surete: 7
	},
	{
		an: "2026",
		nom: "Roadster",
		rendement: 90,
		surete: 8
	}
];
var disciplines = [
	{
		title: "Thermodynamique",
		text: "Cycles de Rankine et d'Otto, rendement, stœchiométrie, λ = 1. Ce que le fluide peut convertir, et ce qu'il perd en chaleur."
	},
	{
		title: "Cinématique",
		text: "Lacet, dérive, adhérence du pneumatique, vectorisation du couple. La trajectoire est une équation avant d'être un volant."
	},
	{
		title: "Électrochimie",
		text: "Densité énergétique, résistance interne, emballement thermique. La cellule est un réacteur que l'on charge et que l'on doit contenir."
	},
	{
		title: "Biomécanique",
		text: "Critère HIC, décélération thoracique, ceinture, prétension. Le corps a des limites que la tôle doit rencontrer avant lui."
	},
	{
		title: "Automatique",
		text: "Boucles ABS et ESP, by-wire, capteurs de lacet. Mesurer, comparer à une consigne, agir avant la saturation."
	}
];
var NAV = [
	{
		href: "#these",
		label: "Thèse"
	},
	{
		href: "#chronologie",
		label: "Chronologie"
	},
	{
		href: "#propulsion",
		label: "Propulsion"
	},
	{
		href: "#surete",
		label: "Sûreté"
	},
	{
		href: "#disciplines",
		label: "Disciplines"
	},
	{
		href: "#correspondance",
		label: "Correspondance"
	}
];
function StageMount(props) {
	const [Stage, setStage] = (0, import_react.useState)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./stage-DGqQx44o.mjs").then((mod) => {
			if (live) setStage(() => mod.CarStage);
		}).catch(() => {
			if (live) setFailed(true);
		});
		return () => {
			live = false;
		};
	}, []);
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center px-6 text-center text-bone-dim",
		children: "La scène WebGL n’a pas démarré. Le dossier reste lisible."
	});
	if (!Stage) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center text-bone-dim",
		children: "Mise au point de la maquette…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, { ...props }) });
}
var SceneBoundary = class extends import_react.Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		if (this.state.failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid h-full place-items-center px-6 text-center text-bone-dim",
			children: "La scène s’est interrompue. Le texte de la conférence reste disponible."
		});
		return this.props.children;
	}
};
function useReducedMotion() {
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const apply = () => setReduced(query.matches);
		apply();
		query.addEventListener("change", apply);
		return () => query.removeEventListener("change", apply);
	}, []);
	return reduced;
}
function ChartTip({ active, payload, label }) {
	if (!active || !payload?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-ink-raise px-3 py-2 text-sm text-bone",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-serif text-base",
			children: label
		}), payload.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-bone-dim",
			children: [
				row.dataKey === "surete" ? "Indice de sûreté" : "Rendement",
				" : ",
				row.value,
				row.dataKey === "rendement" ? " %" : " / 10"
			]
		}, String(row.dataKey)))]
	});
}
function YieldChart({ motion }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "chart-frame" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-frame",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComposedChart, {
				data: yieldCurve,
				margin: {
					top: 12,
					right: 8,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "rgb(243 236 225 / 0.08)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "an",
						tick: {
							fill: "#c9c0b2",
							fontSize: 12
						},
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						yAxisId: "r",
						domain: [0, 100],
						tick: {
							fill: "#c9c0b2",
							fontSize: 12
						},
						axisLine: false,
						tickLine: false,
						width: 36
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						yAxisId: "s",
						orientation: "right",
						domain: [0, 10],
						tick: {
							fill: "#c9c0b2",
							fontSize: 12
						},
						axisLine: false,
						tickLine: false,
						width: 28
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						content: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTip, {
							active: props.active,
							label: props.label,
							payload: props.payload
						}),
						cursor: { fill: "rgb(243 236 225 / 0.04)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						yAxisId: "r",
						dataKey: "rendement",
						fill: "#c56a32",
						radius: [
							6,
							6,
							0,
							0
						],
						isAnimationActive: motion
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						yAxisId: "s",
						type: "monotone",
						dataKey: "surete",
						stroke: "#f3ece1",
						strokeWidth: 2,
						dot: {
							r: 3,
							fill: "#f3ece1"
						},
						isAnimationActive: motion
					})
				]
			})
		})
	});
}
var EMPTY = {
	nom: "",
	affiliation: "",
	email: "",
	intention: "conference",
	message: ""
};
function Correspondance() {
	const [values, setValues] = (0, import_react.useState)(EMPTY);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(false);
	function onSubmit(event) {
		event.preventDefault();
		const next = {};
		if (values.nom.trim().length < 2) next.nom = "Indiquez un nom.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Courriel invalide.";
		if (values.message.trim().length < 12) next.message = "Quelques lignes suffisent, mais pas moins.";
		setErrors(next);
		if (Object.keys(next).length === 0) setSent(true);
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass p-6 md:p-8",
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-wide text-copper uppercase",
				children: "Message reçu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-2 font-serif text-3xl",
				children: "La note est enregistrée ici, sur cet écran."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-bone-dim",
				children: "Aucun serveur ne la conserve : c’est un formulaire de démonstration. Pour une vraie séance, gardez le texte et écrivez depuis votre messagerie."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn-ghost mt-6",
				onClick: () => {
					setSent(false);
					setValues(EMPTY);
				},
				children: "Écrire une autre note"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "glass grid gap-4 p-6 md:p-8",
		onSubmit,
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-2 text-sm text-bone-dim",
					children: [
						"Nom",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field",
							name: "nom",
							autoComplete: "name",
							value: values.nom,
							onChange: (event) => setValues({
								...values,
								nom: event.target.value
							})
						}),
						errors.nom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-copper-2",
							children: errors.nom
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-2 text-sm text-bone-dim",
					children: ["Institution", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field",
						name: "organization",
						autoComplete: "organization",
						value: values.affiliation,
						onChange: (event) => setValues({
							...values,
							affiliation: event.target.value
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-2 text-sm text-bone-dim",
					children: [
						"Courriel",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field",
							name: "email",
							type: "email",
							autoComplete: "email",
							value: values.email,
							onChange: (event) => setValues({
								...values,
								email: event.target.value
							})
						}),
						errors.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-copper-2",
							children: errors.email
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-2 text-sm text-bone-dim",
					children: ["Intention", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "field",
						name: "intention",
						value: values.intention,
						onChange: (event) => setValues({
							...values,
							intention: event.target.value
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "conference",
								children: "Inviter la conférence"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "technique",
								children: "Question technique"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "collaboration",
								children: "Collaboration éditoriale"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-2 text-sm text-bone-dim",
				children: [
					"Message",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "field",
						name: "message",
						value: values.message,
						onChange: (event) => setValues({
							...values,
							message: event.target.value
						})
					}),
					errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-copper-2",
						children: errors.message
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm text-muted",
					children: "Pas de compte, pas d’archive. La validation reste dans le navigateur."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "btn-primary",
					children: "Envoyer la note"
				})]
			})
		]
	});
}
function Presentation() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [filter, setFilter] = (0, import_react.useState)("tous");
	const [presenting, setPresenting] = (0, import_react.useState)(false);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const closeRef = (0, import_react.useRef)(null);
	const motion = !useReducedMotion();
	const era = eras[index];
	const visible = (0, import_react.useMemo)(() => eras.map((item, i) => ({
		item,
		i
	})).filter(({ item }) => filter === "tous" || item.domains.includes(filter)), [filter]);
	(0, import_react.useEffect)(() => {
		if (!visible.some(({ i }) => i === index) && visible[0]) setIndex(visible[0].i);
	}, [visible, index]);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = presenting ? "hidden" : "";
		if (presenting) closeRef.current?.focus();
		return () => {
			document.body.style.overflow = "";
		};
	}, [presenting]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const tag = event.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
			if (event.key === "ArrowRight") setIndex((value) => Math.min(eras.length - 1, value + 1));
			if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1));
			if (event.key === "Escape") setPresenting(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "liquid-field",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#these",
				className: "sr-only",
				children: "Aller au contenu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 px-4 pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#these",
							className: "px-2 font-serif text-xl",
							children: "Chronoverre"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden md:flex",
							"aria-label": "Sections",
							children: NAV.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: link.href,
								className: "nav-link",
								children: link.label
							}, link.href))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "icon-btn md:hidden",
							"aria-expanded": menu,
							"aria-label": menu ? "Fermer le menu" : "Ouvrir le menu",
							onClick: () => setMenu((open) => !open),
							children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})
					]
				}), menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "glass mx-auto mt-2 flex max-w-6xl flex-col p-2 md:hidden",
					"aria-label": "Sections",
					children: NAV.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: link.href,
						className: "nav-link",
						onClick: () => setMenu(false),
						children: link.label
					}, link.href))
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "these",
					className: "mx-auto grid max-w-6xl gap-8 px-4 pt-10 pb-12 lg:grid-cols-12 lg:items-end lg:pt-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm tracking-[0.18em] text-copper uppercase",
								children: "Atlas · 1769 — 2026"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-serif text-5xl leading-[1.05] font-medium text-balance md:text-6xl",
								children: "Du cycle de Rankine au couple vectoriel."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-xl text-lg text-bone-dim",
								children: "Deux siècles et demi de morphogenèse automobile, lus comme une physique : la vapeur saturée, le cycle d’Otto, l’électrochimie du lithium, et la mutation parallèle des systèmes qui évitent le choc ou le rendent survivable."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn-primary",
									href: "#chronologie",
									children: "Lire la chronologie"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-ghost",
									onClick: () => setPresenting(true),
									children: "Lancer la présentation"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "vitrine-slot lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vitrine, {
							presenting,
							eraIndex: index,
							motion,
							onSelect: setIndex,
							onPresent: () => setPresenting(true),
							onClose: () => setPresenting(false),
							closeRef
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-4 pb-6",
					"aria-label": "Séquences",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6",
						children: eras.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "epoch",
							"data-active": i === index,
							onClick: () => setIndex(i),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-copper",
								children: item.year
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block font-serif text-lg leading-tight",
								children: item.title
							})]
						}) }, item.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Glisser sur la maquette pour orbiter. Flèches gauche et droite pour changer d’époque."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-3xl px-4 py-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm tracking-[0.16em] text-copper uppercase",
							children: "Thèse"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-4xl leading-tight",
							children: "La voiture est une équation qui dissipe."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-bone-dim",
							children: "Chaque architecture répond à la même contrainte : transformer une réserve d’énergie en quantité de mouvement, puis annuler cette quantité sans détruire le corps qui la porte. Le fluide change — eau, hydrocarbure, lithium — la double exigence non."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-bone-dim",
							children: "Les objets de la scène sont des maquettes d’étude, pas des répliques. Elles isolent une silhouette pour que l’œil compare la chaudière, le monocylindre, la berline hydraulique, la berline asservie et le coin électrique. Les ordres de grandeur sont pédagogiques."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "chronologie",
					className: "mx-auto max-w-6xl px-4 py-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm tracking-[0.16em] text-copper uppercase",
								children: "Chronologie"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-serif text-4xl",
								children: "Six bornes, pas un catalogue."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									visible.length,
									" séquence",
									visible.length > 1 ? "s" : "",
									" · survol pour la notice"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "chip-row mt-6 flex gap-2 overflow-x-auto pb-1",
							role: "toolbar",
							"aria-label": "Filtrer par domaine",
							children: domains.map((domain) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "chip",
								"data-active": filter === domain.id,
								"aria-pressed": filter === domain.id,
								onClick: () => setFilter(domain.id),
								children: domain.label
							}, domain.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
							children: visible.map(({ item, i }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "glass era-card",
								"data-active": i === index,
								onClick: () => setIndex(i),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-copper",
										children: item.year
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 font-serif text-2xl leading-tight",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 text-sm text-muted",
										children: item.kicker
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-4 grid grid-cols-3 gap-2",
										children: item.metrics.map((metric) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs tracking-wide text-muted uppercase",
												children: metric.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-sm text-bone",
												children: metric.value
											})]
										}, metric.label))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "blurb text-sm text-bone-dim",
										children: item.summary
									})
								]
							}) }, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							id: "fiche",
							className: "glass rise mt-6 grid gap-6 p-6 md:grid-cols-2 md:p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-copper",
									children: [
										era.year,
										" · ",
										era.vehicle
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 font-serif text-3xl",
									children: era.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm tracking-wide text-muted uppercase",
									children: era.kicker
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mt-5 font-serif text-xl",
									children: "Propulsion"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-bone-dim",
									children: era.engine
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-serif text-xl",
									children: "Sûreté"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-bone-dim",
									children: era.safety
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn-ghost mt-6",
									href: "#scene",
									children: "Revoir la maquette"
								})
							] })]
						}, era.id)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "propulsion",
					className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm tracking-[0.16em] text-copper uppercase",
								children: "Propulsion"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-serif text-4xl leading-tight",
								children: "Du travail du fluide au travail du champ."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-bone-dim",
								children: "La vapeur cède de l’enthalpie dans un piston, puis se condense : presque tout revient à la chaleur. Otto enferme la combustion, gagne en pression, reste borné par Carnot. L’injection et λ = 1 ne changent pas cette borne ; ils rendent le réacteur propre assez pour un catalyseur."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-bone-dim",
								children: "La machine électrique saute le cycle thermique du véhicule. Le rendement proche de 90 % concerne l’onduleur et le moteur, pas la centrale qui a chargé la cellule. Le comparer aux 30 % d’un Otto sans le dire serait une faute. Le graphique le montre quand même, côte à côte, précisément pour que l’écart d’ordre de grandeur se voie — et se discute."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass p-4 md:p-6 lg:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex flex-wrap items-baseline justify-between gap-2 px-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-serif text-2xl",
									children: "Rendement de traction et indice de sûreté"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Barres : % · courbe : indice 1–10"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YieldChart, { motion }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-2 pt-2 text-sm text-muted",
								children: "1769–1995 : rendement thermique approximatif du moteur. 2026 : chaîne électrique (machines + onduleurs). L’indice de sûreté est une échelle interne de lecture, pas une mesure HIC."
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "surete",
					className: "mx-auto max-w-6xl px-4 py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm tracking-[0.16em] text-copper uppercase",
							children: "Sûreté"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 max-w-3xl font-serif text-4xl leading-tight",
							children: "Éviter le choc, puis survivre à celui que l’on n’a pas évité."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 grid gap-4 lg:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "glass p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-copper",
											children: "Passive · secondaire"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-serif text-2xl",
											children: "La structure encaisse"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-bone-dim",
											children: "Zones de déformation (Barényi), cellule indéformable, ceinture à trois points (Bohlin, 1959), airbag, appuie-tête, prétensionneurs. Le critère HIC traduit l’impulsion reçue par le crâne en un nombre que l’on peut refuser. Le corps n’est plus le fusible."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "glass p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-copper",
											children: "Active · primaire"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-serif text-2xl",
											children: "La boucle corrige"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-bone-dim",
											children: "Frein qui ne bloque pas (ABS, 1978), moment de lacet contré roue par roue (ESP, 1995), puis couple électrique dosé sans différentiel. La consigne est une trajectoire. L’erreur est un capteur. L’actionneur agit avant que le pneu ne sature."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "glass p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-copper",
											children: "Risque nouveau"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-serif text-2xl",
											children: "La cellule thermique"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-bone-dim",
											children: "L’emballement d’une batterie n’est pas un incendie d’essence. Il se propage de cellule en cellule si le BMS, le compartimentage et le refroidissement lâchent. Le Roadster annoncé ajoute le by-wire et le carbone ; il n’abolit pas cette physique. Production visée : 2028."
										})
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "disciplines",
					className: "mx-auto max-w-6xl px-4 py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm tracking-[0.16em] text-copper uppercase",
							children: "Disciplines"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-4xl",
							children: "Ce que la lecture mobilise."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5",
							children: disciplines.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "glass p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-copper",
										children: ["0", i + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 font-serif text-xl",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-bone-dim",
										children: item.text
									})
								]
							}, item.title))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "correspondance",
					className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm tracking-[0.16em] text-copper uppercase",
								children: "Correspondance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-serif text-4xl leading-tight",
								children: "Proposer une séance."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-bone-dim",
								children: "La conférence suit les six maquettes, du fardier au Roadster, en s’arrêtant sur le rendement et sur les boucles de sûreté. Indiquez le cadre : amphithéâtre, revue, atelier."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Correspondance, {})
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-3xl",
							children: "Chronoverre"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-bone-dim",
							children: "Présentation de morphogenèse automobile. Verre liquide, maquettes, vocabulaire de physique — pas un catalogue de produits."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "grid content-start gap-1",
							"aria-label": "Pied de page",
							children: NAV.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: link.href,
								className: "nav-link px-0",
								children: link.label
							}, link.href))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Les chiffres du Tesla Roadster sont ceux déclarés lors de la présentation d’octobre 2026 (deux machines arrière, environ 150 kWh, plus de 1 MW annoncés, by-wire). La production est visée pour 2028 : ceci n’est pas un rapport d’homologation. Les rendements antérieurs sont des ordres de grandeur."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-4 text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1769 — 2026" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rankine · Otto · λ · HIC · Wh/kg" })]
				})]
			})
		]
	});
}
function Vitrine({ presenting, eraIndex, motion, onSelect, onPresent, onClose, closeRef }) {
	const era = eras[eraIndex];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "scene",
		className: presenting ? "fixed inset-0 z-40 flex flex-col bg-ink" : "glass flex h-full flex-col",
		role: presenting ? "dialog" : void 0,
		"aria-modal": presenting || void 0,
		"aria-label": presenting ? "Présentation des maquettes" : "Maquette tridimensionnelle",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: presenting ? "relative min-h-0 flex-1" : "vitrine-stage relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageMount, {
					index: eraIndex,
					motion,
					onSelect
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "sr-only",
					"aria-live": "polite",
					children: [
						era.year,
						". ",
						era.title,
						". ",
						era.summary
					]
				}),
				presenting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: closeRef,
					type: "button",
					className: "btn-ghost absolute top-4 right-4",
					onClick: onClose,
					children: "Fermer"
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: presenting ? "p-4 md:p-6" : "border-t border-line px-4 py-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: presenting ? "glass mx-auto max-w-3xl p-5 md:p-6" : "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-copper",
							children: [
								String(eraIndex + 1).padStart(2, "0"),
								" / ",
								String(eras.length).padStart(2, "0"),
								" · ",
								era.year
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-2xl leading-tight",
							children: era.title
						}),
						presenting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-bone-dim",
							children: era.summary
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-2 md:mt-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "icon-btn",
							"aria-label": "Époque précédente",
							disabled: eraIndex === 0,
							onClick: () => onSelect(eraIndex - 1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "icon-btn",
							"aria-label": "Époque suivante",
							disabled: eraIndex === eras.length - 1,
							onClick: () => onSelect(eraIndex + 1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
						}),
						presenting ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn-primary",
							onClick: onPresent,
							children: "Présenter"
						})
					]
				})]
			})
		})]
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, {});
}
//#endregion
export { eras as n, routes_exports as t };
