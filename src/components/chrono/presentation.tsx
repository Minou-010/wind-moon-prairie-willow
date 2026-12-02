import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { disciplines, domains, eras, yieldCurve, type Domain } from "@/data/eras";

const NAV = [
  { href: "#these", label: "Thèse" },
  { href: "#chronologie", label: "Chronologie" },
  { href: "#propulsion", label: "Propulsion" },
  { href: "#surete", label: "Sûreté" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#correspondance", label: "Correspondance" },
];

type StageProps = {
  index: number;
  motion: boolean;
  onSelect: (index: number) => void;
};

function StageMount(props: StageProps) {
  const [Stage, setStage] = useState<ComponentType<StageProps> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    void import("@/components/scene/stage")
      .then((mod) => {
        if (live) setStage(() => mod.CarStage);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, []);

  if (failed) {
    return (
      <div className="grid h-full place-items-center px-6 text-center text-bone-dim">
        La scène WebGL n’a pas démarré. Le dossier reste lisible.
      </div>
    );
  }
  if (!Stage) {
    return (
      <div className="grid h-full place-items-center text-bone-dim">Mise au point de la maquette…</div>
    );
  }
  return (
    <SceneBoundary>
      <Stage {...props} />
    </SceneBoundary>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="grid h-full place-items-center px-6 text-center text-bone-dim">
          La scène s’est interrompue. Le texte de la conférence reste disponible.
        </div>
      );
    }
    return this.props.children;
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  return reduced;
}

type TipRow = { name?: string; value?: number; color?: string; dataKey?: string };

function ChartTip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TipRow[];
  label?: string | number;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-ink-raise px-3 py-2 text-sm text-bone">
      <p className="font-serif text-base">{label}</p>
      {payload.map((row) => (
        <p key={String(row.dataKey)} className="text-bone-dim">
          {row.dataKey === "surete" ? "Indice de sûreté" : "Rendement"} : {row.value}
          {row.dataKey === "rendement" ? " %" : " / 10"}
        </p>
      ))}
    </div>
  );
}

function YieldChart({ motion }: { motion: boolean }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return <div className="chart-frame" />;
  return (
    <div className="chart-frame">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={yieldCurve} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgb(243 236 225 / 0.08)" vertical={false} />
          <XAxis
            dataKey="an"
            tick={{ fill: "#c9c0b2", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="r"
            domain={[0, 100]}
            tick={{ fill: "#c9c0b2", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <YAxis
            yAxisId="s"
            orientation="right"
            domain={[0, 10]}
            tick={{ fill: "#c9c0b2", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={28}
          />
          <Tooltip
            content={(props) => (
              <ChartTip
                active={props.active}
                label={props.label}
                payload={props.payload as TipRow[] | undefined}
              />
            )}
            cursor={{ fill: "rgb(243 236 225 / 0.04)" }}
          />
          <Bar
            yAxisId="r"
            dataKey="rendement"
            fill="#c56a32"
            radius={[6, 6, 0, 0]}
            isAnimationActive={motion}
          />
          <Line
            yAxisId="s"
            type="monotone"
            dataKey="surete"
            stroke="#f3ece1"
            strokeWidth={2}
            dot={{ r: 3, fill: "#f3ece1" }}
            isAnimationActive={motion}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

type FormState = {
  nom: string;
  affiliation: string;
  email: string;
  intention: "conference" | "technique" | "collaboration";
  message: string;
};

const EMPTY: FormState = {
  nom: "",
  affiliation: "",
  email: "",
  intention: "conference",
  message: "",
};

function Correspondance() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.nom.trim().length < 2) next.nom = "Indiquez un nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Courriel invalide.";
    if (values.message.trim().length < 12) next.message = "Quelques lignes suffisent, mais pas moins.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="glass p-6 md:p-8" role="status">
        <p className="text-sm tracking-wide text-copper uppercase">Message reçu</p>
        <h3 className="mt-2 font-serif text-3xl">La note est enregistrée ici, sur cet écran.</h3>
        <p className="mt-3 max-w-xl text-bone-dim">
          Aucun serveur ne la conserve : c’est un formulaire de démonstration. Pour une vraie séance,
          gardez le texte et écrivez depuis votre messagerie.
        </p>
        <button
          type="button"
          className="btn-ghost mt-6"
          onClick={() => {
            setSent(false);
            setValues(EMPTY);
          }}
        >
          Écrire une autre note
        </button>
      </div>
    );
  }

  return (
    <form className="glass grid gap-4 p-6 md:p-8" onSubmit={onSubmit} noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-bone-dim">
          Nom
          <input
            className="field"
            name="nom"
            autoComplete="name"
            value={values.nom}
            onChange={(event) => setValues({ ...values, nom: event.target.value })}
          />
          {errors.nom ? <span className="text-copper-2">{errors.nom}</span> : null}
        </label>
        <label className="grid gap-2 text-sm text-bone-dim">
          Institution
          <input
            className="field"
            name="organization"
            autoComplete="organization"
            value={values.affiliation}
            onChange={(event) => setValues({ ...values, affiliation: event.target.value })}
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-bone-dim">
          Courriel
          <input
            className="field"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
          />
          {errors.email ? <span className="text-copper-2">{errors.email}</span> : null}
        </label>
        <label className="grid gap-2 text-sm text-bone-dim">
          Intention
          <select
            className="field"
            name="intention"
            value={values.intention}
            onChange={(event) =>
              setValues({
                ...values,
                intention: event.target.value as FormState["intention"],
              })
            }
          >
            <option value="conference">Inviter la conférence</option>
            <option value="technique">Question technique</option>
            <option value="collaboration">Collaboration éditoriale</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm text-bone-dim">
        Message
        <textarea
          className="field"
          name="message"
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
        />
        {errors.message ? <span className="text-copper-2">{errors.message}</span> : null}
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-sm text-muted">
          Pas de compte, pas d’archive. La validation reste dans le navigateur.
        </p>
        <button type="submit" className="btn-primary">
          Envoyer la note
        </button>
      </div>
    </form>
  );
}

export function Presentation() {
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState<Domain | "tous">("tous");
  const [presenting, setPresenting] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const motion = !reduced;
  const era = eras[index];

  const visible = useMemo(
    () => eras.map((item, i) => ({ item, i })).filter(({ item }) => filter === "tous" || item.domains.includes(filter)),
    [filter],
  );

  useEffect(() => {
    if (!visible.some(({ i }) => i === index) && visible[0]) setIndex(visible[0].i);
  }, [visible, index]);

  useEffect(() => {
    document.body.style.overflow = presenting ? "hidden" : "";
    if (presenting) closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [presenting]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") setIndex((value) => Math.min(eras.length - 1, value + 1));
      if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1));
      if (event.key === "Escape") setPresenting(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="liquid-field">
      <a href="#these" className="sr-only">
        Aller au contenu
      </a>
      <header className="sticky top-0 z-30 px-4 pt-3">
        <div className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2">
          <a href="#these" className="px-2 font-serif text-xl">
            Chronoverre
          </a>
          <nav className="hidden md:flex" aria-label="Sections">
            {NAV.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="icon-btn md:hidden"
            aria-expanded={menu}
            aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu ? (
          <nav className="glass mx-auto mt-2 flex max-w-6xl flex-col p-2 md:hidden" aria-label="Sections">
            {NAV.map((link) => (
              <a key={link.href} href={link.href} className="nav-link" onClick={() => setMenu(false)}>
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main>
        <section id="these" className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 pb-12 lg:grid-cols-12 lg:items-end lg:pt-16">
          <div className="lg:col-span-5">
            <p className="text-sm tracking-[0.18em] text-copper uppercase">Atlas · 1769 — 2026</p>
            <h1 className="mt-3 font-serif text-5xl leading-[1.05] font-medium text-balance md:text-6xl">
              Du cycle de Rankine au couple vectoriel.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-bone-dim">
              Deux siècles et demi de morphogenèse automobile, lus comme une physique : la vapeur saturée,
              le cycle d’Otto, l’électrochimie du lithium, et la mutation parallèle des systèmes qui
              évitent le choc ou le rendent survivable.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-primary" href="#chronologie">
                Lire la chronologie
              </a>
              <button type="button" className="btn-ghost" onClick={() => setPresenting(true)}>
                Lancer la présentation
              </button>
            </div>
          </div>
          <div className="vitrine-slot lg:col-span-7">
            <Vitrine
              presenting={presenting}
              eraIndex={index}
              motion={motion}
              onSelect={setIndex}
              onPresent={() => setPresenting(true)}
              onClose={() => setPresenting(false)}
              closeRef={closeRef}
            />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-6" aria-label="Séquences">
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {eras.map((item, i) => (
              <li key={item.id}>
                <button type="button" className="epoch" data-active={i === index} onClick={() => setIndex(i)}>
                  <span className="block text-sm text-copper">{item.year}</span>
                  <span className="mt-1 block font-serif text-lg leading-tight">{item.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-muted">
            Glisser sur la maquette pour orbiter. Flèches gauche et droite pour changer d’époque.
          </p>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-12">
          <p className="text-sm tracking-[0.16em] text-copper uppercase">Thèse</p>
          <h2 className="mt-2 font-serif text-4xl leading-tight">La voiture est une équation qui dissipe.</h2>
          <p className="mt-4 text-bone-dim">
            Chaque architecture répond à la même contrainte : transformer une réserve d’énergie en
            quantité de mouvement, puis annuler cette quantité sans détruire le corps qui la porte.
            Le fluide change — eau, hydrocarbure, lithium — la double exigence non.
          </p>
          <p className="mt-4 text-bone-dim">
            Les objets de la scène sont des maquettes d’étude, pas des répliques. Elles isolent une
            silhouette pour que l’œil compare la chaudière, le monocylindre, la berline hydraulique,
            la berline asservie et le coin électrique. Les ordres de grandeur sont pédagogiques.
          </p>
        </section>

        <section id="chronologie" className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm tracking-[0.16em] text-copper uppercase">Chronologie</p>
              <h2 className="mt-2 font-serif text-4xl">Six bornes, pas un catalogue.</h2>
            </div>
            <p className="text-sm text-muted">
              {visible.length} séquence{visible.length > 1 ? "s" : ""} · survol pour la notice
            </p>
          </div>
          <div className="chip-row mt-6 flex gap-2 overflow-x-auto pb-1" role="toolbar" aria-label="Filtrer par domaine">
            {domains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                className="chip"
                data-active={filter === domain.id}
                aria-pressed={filter === domain.id}
                onClick={() => setFilter(domain.id)}
              >
                {domain.label}
              </button>
            ))}
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map(({ item, i }) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="glass era-card"
                  data-active={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span className="text-sm text-copper">{item.year}</span>
                  <span className="mt-1 font-serif text-2xl leading-tight">{item.title}</span>
                  <span className="mt-1 text-sm text-muted">{item.kicker}</span>
                  <span className="mt-4 grid grid-cols-3 gap-2">
                    {item.metrics.map((metric) => (
                      <span key={metric.label} className="block">
                        <span className="block text-xs tracking-wide text-muted uppercase">{metric.label}</span>
                        <span className="mt-1 block text-sm text-bone">{metric.value}</span>
                      </span>
                    ))}
                  </span>
                  <span className="blurb text-sm text-bone-dim">{item.summary}</span>
                </button>
              </li>
            ))}
          </ul>

          <article id="fiche" key={era.id} className="glass rise mt-6 grid gap-6 p-6 md:grid-cols-2 md:p-8">
            <div>
              <p className="text-sm text-copper">{era.year} · {era.vehicle}</p>
              <h3 className="mt-1 font-serif text-3xl">{era.title}</h3>
              <p className="mt-2 text-sm tracking-wide text-muted uppercase">{era.kicker}</p>
              <h4 className="mt-5 font-serif text-xl">Propulsion</h4>
              <p className="mt-2 text-bone-dim">{era.engine}</p>
            </div>
            <div>
              <h4 className="font-serif text-xl">Sûreté</h4>
              <p className="mt-2 text-bone-dim">{era.safety}</p>
              <a className="btn-ghost mt-6" href="#scene">
                Revoir la maquette
              </a>
            </div>
          </article>
        </section>

        <section id="propulsion" className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm tracking-[0.16em] text-copper uppercase">Propulsion</p>
            <h2 className="mt-2 font-serif text-4xl leading-tight">Du travail du fluide au travail du champ.</h2>
            <p className="mt-4 text-bone-dim">
              La vapeur cède de l’enthalpie dans un piston, puis se condense : presque tout revient à la
              chaleur. Otto enferme la combustion, gagne en pression, reste borné par Carnot. L’injection
              et λ = 1 ne changent pas cette borne ; ils rendent le réacteur propre assez pour un
              catalyseur.
            </p>
            <p className="mt-4 text-bone-dim">
              La machine électrique saute le cycle thermique du véhicule. Le rendement proche de 90 %
              concerne l’onduleur et le moteur, pas la centrale qui a chargé la cellule. Le comparer aux
              30 % d’un Otto sans le dire serait une faute. Le graphique le montre quand même, côte à côte,
              précisément pour que l’écart d’ordre de grandeur se voie — et se discute.
            </p>
          </div>
          <div className="glass p-4 md:p-6 lg:col-span-7">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 px-2">
              <h3 className="font-serif text-2xl">Rendement de traction et indice de sûreté</h3>
              <p className="text-sm text-muted">Barres : % · courbe : indice 1–10</p>
            </div>
            <YieldChart motion={motion} />
            <p className="px-2 pt-2 text-sm text-muted">
              1769–1995 : rendement thermique approximatif du moteur. 2026 : chaîne électrique
              (machines + onduleurs). L’indice de sûreté est une échelle interne de lecture, pas une
              mesure HIC.
            </p>
          </div>
        </section>

        <section id="surete" className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-sm tracking-[0.16em] text-copper uppercase">Sûreté</p>
          <h2 className="mt-2 max-w-3xl font-serif text-4xl leading-tight">
            Éviter le choc, puis survivre à celui que l’on n’a pas évité.
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <article className="glass p-6">
              <p className="text-sm text-copper">Passive · secondaire</p>
              <h3 className="mt-2 font-serif text-2xl">La structure encaisse</h3>
              <p className="mt-3 text-bone-dim">
                Zones de déformation (Barényi), cellule indéformable, ceinture à trois points (Bohlin, 1959),
                airbag, appuie-tête, prétensionneurs. Le critère HIC traduit l’impulsion reçue par le crâne
                en un nombre que l’on peut refuser. Le corps n’est plus le fusible.
              </p>
            </article>
            <article className="glass p-6">
              <p className="text-sm text-copper">Active · primaire</p>
              <h3 className="mt-2 font-serif text-2xl">La boucle corrige</h3>
              <p className="mt-3 text-bone-dim">
                Frein qui ne bloque pas (ABS, 1978), moment de lacet contré roue par roue (ESP, 1995),
                puis couple électrique dosé sans différentiel. La consigne est une trajectoire. L’erreur
                est un capteur. L’actionneur agit avant que le pneu ne sature.
              </p>
            </article>
            <article className="glass p-6">
              <p className="text-sm text-copper">Risque nouveau</p>
              <h3 className="mt-2 font-serif text-2xl">La cellule thermique</h3>
              <p className="mt-3 text-bone-dim">
                L’emballement d’une batterie n’est pas un incendie d’essence. Il se propage de cellule en
                cellule si le BMS, le compartimentage et le refroidissement lâchent. Le Roadster annoncé
                ajoute le by-wire et le carbone ; il n’abolit pas cette physique. Production visée : 2028.
              </p>
            </article>
          </div>
        </section>

        <section id="disciplines" className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-sm tracking-[0.16em] text-copper uppercase">Disciplines</p>
          <h2 className="mt-2 font-serif text-4xl">Ce que la lecture mobilise.</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {disciplines.map((item, i) => (
              <li key={item.title} className="glass p-5">
                <p className="text-sm text-copper">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-xl">{item.title}</h3>
                <p className="mt-2 text-sm text-bone-dim">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="correspondance" className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm tracking-[0.16em] text-copper uppercase">Correspondance</p>
            <h2 className="mt-2 font-serif text-4xl leading-tight">Proposer une séance.</h2>
            <p className="mt-4 text-bone-dim">
              La conférence suit les six maquettes, du fardier au Roadster, en s’arrêtant sur le rendement
              et sur les boucles de sûreté. Indiquez le cadre : amphithéâtre, revue, atelier.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Correspondance />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl">Chronoverre</p>
            <p className="mt-3 text-bone-dim">
              Présentation de morphogenèse automobile. Verre liquide, maquettes, vocabulaire de physique —
              pas un catalogue de produits.
            </p>
          </div>
          <nav className="grid content-start gap-1" aria-label="Pied de page">
            {NAV.map((link) => (
              <a key={link.href} href={link.href} className="nav-link px-0">
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-muted">
            Les chiffres du Tesla Roadster sont ceux déclarés lors de la présentation d’octobre 2026
            (deux machines arrière, environ 150 kWh, plus de 1 MW annoncés, by-wire). La production est
            visée pour 2028 : ceci n’est pas un rapport d’homologation. Les rendements antérieurs sont
            des ordres de grandeur.
          </p>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-4 text-sm text-muted">
          <span>1769 — 2026</span>
          <span>Rankine · Otto · λ · HIC · Wh/kg</span>
        </div>
      </footer>
    </div>
  );
}

function Vitrine({
  presenting,
  eraIndex,
  motion,
  onSelect,
  onPresent,
  onClose,
  closeRef,
}: {
  presenting: boolean;
  eraIndex: number;
  motion: boolean;
  onSelect: (index: number) => void;
  onPresent: () => void;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
}) {
  const era = eras[eraIndex];
  return (
    <div
      id="scene"
      className={presenting ? "fixed inset-0 z-40 flex flex-col bg-ink" : "glass flex h-full flex-col"}
      role={presenting ? "dialog" : undefined}
      aria-modal={presenting || undefined}
      aria-label={presenting ? "Présentation des maquettes" : "Maquette tridimensionnelle"}
    >
      <div className={presenting ? "relative min-h-0 flex-1" : "vitrine-stage relative"}>
        <StageMount index={eraIndex} motion={motion} onSelect={onSelect} />
        <p className="sr-only" aria-live="polite">
          {era.year}. {era.title}. {era.summary}
        </p>
        {presenting ? (
          <button ref={closeRef} type="button" className="btn-ghost absolute top-4 right-4" onClick={onClose}>
            Fermer
          </button>
        ) : null}
      </div>
      <div className={presenting ? "p-4 md:p-6" : "border-t border-line px-4 py-3"}>
        <div className={presenting ? "glass mx-auto max-w-3xl p-5 md:p-6" : "flex flex-wrap items-center justify-between gap-3"}>
          <div className="max-w-2xl">
            <p className="text-sm text-copper">
              {String(eraIndex + 1).padStart(2, "0")} / {String(eras.length).padStart(2, "0")} · {era.year}
            </p>
            <p className="font-serif text-2xl leading-tight">{era.title}</p>
            {presenting ? <p className="mt-2 text-bone-dim">{era.summary}</p> : null}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-0">
            <button
              type="button"
              className="icon-btn"
              aria-label="Époque précédente"
              disabled={eraIndex === 0}
              onClick={() => onSelect(eraIndex - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Époque suivante"
              disabled={eraIndex === eras.length - 1}
              onClick={() => onSelect(eraIndex + 1)}
            >
              <ChevronRight />
            </button>
            {presenting ? null : (
              <button type="button" className="btn-primary" onClick={onPresent}>
                Présenter
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
