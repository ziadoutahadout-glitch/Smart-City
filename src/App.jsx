const navItems = [
  { label: "Accueil" },
  { label: "Présentation", sub: ["Vision institutionnelle", "Gouvernance"] },
  { label: "Recherche", sub: ["Domaines scientifiques", "Unités et laboratoires"] },
  { label: "Formation", sub: ["Programmes", "Accompagnement étudiants"] },
  { label: "Innovation", sub: ["Projets Smart Inov", "Transfert technologique"] },
  { label: "Contact" },
];

const keyStats = [
  { value: "12", label: "Projets actifs" },
  { value: "8", label: "Laboratoires partenaires" },
  { value: "200+", label: "Étudiants" },
  { value: "15", label: "Partenaires" },
];

const organizationItems = [
  {
    title: "ENSA Marrakech",
    description: "Coordination des filières d'ingénierie et des projets d'innovation appliquée.",
  },
  {
    title: "Facultés UCA",
    description: "Mobilisation des composantes académiques dans les programmes transdisciplinaires.",
  },
  {
    title: "Laboratoires",
    description: "Production scientifique, expérimentation et valorisation des résultats de recherche.",
  },
  {
    title: "Partenaires",
    description: "Collaboration institutionnelle avec les acteurs nationaux et territoriaux de l'innovation.",
  },
];

const researchDomains = [
  {
    title: "IA & Data Science",
    description: "Méthodes d'intelligence artificielle pour l'analyse avancée des données académiques.",
  },
  {
    title: "Ingénierie",
    description: "Conception de systèmes robustes pour les besoins industriels et universitaires.",
  },
  {
    title: "IoT & Systèmes",
    description: "Objets connectés, instrumentation et supervision des environnements intelligents.",
  },
  {
    title: "Health Tech",
    description: "Applications numériques dédiées aux usages médicaux et à la santé publique.",
  },
  {
    title: "Recherche & Innovation",
    description: "Structuration des projets collaboratifs et transfert des résultats vers l'écosystème.",
  },
];

const newsItems = [
  {
    date: "17 mai 2026",
    title: "Ouverture du programme annuel Smart Inov 2026",
    summary:
      "L'initiative lance un nouveau cycle de projets académiques en coordination avec les établissements de l'UCA.",
  },
  {
    date: "04 mai 2026",
    title: "Rencontre scientifique inter-établissements à l'ENSA Marrakech",
    summary:
      "Des équipes de recherche présentent leurs travaux sur l'intelligence artificielle et les systèmes embarqués.",
  },
  {
    date: "21 avril 2026",
    title: "Atelier méthodologique sur la valorisation de la recherche",
    summary:
      "Session dédiée à la structuration des résultats scientifiques et au renforcement des collaborations institutionnelles.",
  },
  {
    date: "09 avril 2026",
    title: "Convention de partenariat pour les plateformes technologiques",
    summary:
      "Mise en place d'un cadre commun pour l'accompagnement des projets de recherche appliquée.",
  },
];

const projects = [
  {
    title: "Plateforme de pilotage énergétique des campus",
    code: "#SI-2024-07",
    lab: "Laboratoire Systèmes Intelligents",
    status: "En cours · 2024-2026",
  },
  {
    title: "Réseau IoT universitaire pour la surveillance environnementale",
    code: "#SI-2025-03",
    lab: "Laboratoire Réseaux & Objets Connectés",
    status: "En cours · 2025-2026",
  },
  {
    title: "Aide à la décision pour la gouvernance académique",
    code: "#SI-2024-11",
    lab: "Laboratoire Data & Systèmes d'Information",
    status: "En cours · 2024-2026",
  },
];

function SectionHeading({ title }) {
  return <h2 className="mb-6 border-b border-[#dde3ea] pb-3 text-[24px] font-semibold text-[#003366]">{title}</h2>;
}

function OutlineIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#003366]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 12h8M8 8h8M8 16h5" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f6f9] text-[#1f2d3d]">
      <header className="border-b border-[#dde3ea] bg-white">
        <div className="border-b border-[#dde3ea] bg-[#f4f6f9]">
          <div className="mx-auto flex max-w-[1200px] justify-end gap-5 px-4 py-2 text-[12px] text-[#003366]">
            <a href="#" className="transition-colors duration-200 ease-in-out hover:text-[#c8102e]">
              Espace Étudiant
            </a>
            <a href="#" className="transition-colors duration-200 ease-in-out hover:text-[#c8102e]">
              Intranet
            </a>
            <a href="#" className="transition-colors duration-200 ease-in-out hover:text-[#c8102e]">
              Contact
            </a>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#dde3ea] bg-white">
              <span className="text-[13px] font-semibold text-[#003366]">UCA</span>
            </div>
            <div>
              <p className="text-[22px] font-semibold leading-none text-[#003366]">Smart Inov</p>
              <p className="mt-1 text-[12px] text-[#4b5a6a]">Université Cadi Ayyad</p>
            </div>
          </div>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[15px] text-[#003366]">
              {navItems.map((item) => (
                <li key={item.label} className="group relative">
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 border-b-2 border-transparent py-2 font-semibold transition-colors duration-200 ease-in-out hover:border-[#003366]"
                  >
                    {item.label}
                    {item.sub ? <span className="text-[12px]">▾</span> : null}
                  </a>
                  {item.sub ? (
                    <ul className="invisible absolute left-0 top-full z-10 mt-0 min-w-[220px] border border-[#dde3ea] bg-white opacity-0 transition-opacity duration-200 ease-in-out group-hover:visible group-hover:opacity-100">
                      {item.sub.map((subItem) => (
                        <li key={subItem} className="border-b border-[#dde3ea] last:border-b-0">
                          <a
                            href="#"
                            className="block px-3 py-2 text-[13px] text-[#003366] transition-colors duration-200 ease-in-out hover:bg-[#f4f6f9]"
                          >
                            {subItem}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative h-[300px] overflow-hidden border-b border-[#dde3ea] bg-[#003366]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(45deg, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(-45deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-center px-4">
            <p className="mb-4 text-[13px] text-white/85">Accueil &gt; Innovation &gt; Smart Inov</p>
            <h1 className="text-[40px] font-semibold text-white">Smart Inov</h1>
            <p className="mt-3 max-w-[700px] text-[17px] text-white/90">
              Initiative d'innovation numérique de l'Université Cadi Ayyad.
            </p>
          </div>
        </section>

        <section className="border-b border-[#dde3ea] bg-white">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#dde3ea] px-4 md:grid-cols-2 md:divide-y-0 md:divide-x lg:grid-cols-4">
            {keyStats.map((stat) => (
              <article key={stat.label} className="py-8 text-center">
                <p className="text-[38px] font-semibold leading-none text-[#c8102e]">{stat.value}</p>
                <p className="mt-3 text-[14px] text-[#5f6d7a]">{stat.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading title="À propos" />
            <p className="text-[15px] leading-7 text-[#33485e]">
              Smart Inov constitue un cadre institutionnel de coordination des initiatives numériques au sein de l'Université Cadi
              Ayyad. Le portail organise les actions liées à la recherche appliquée, à l'innovation pédagogique et à la
              collaboration inter-établissements.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-[#33485e]">
              Cette dynamique s'inscrit dans une approche académique structurée, alignée sur les priorités de l'UCA en matière de
              formation, de production scientifique et de valorisation des résultats de recherche.
            </p>
          </div>
          <aside className="border border-[#dde3ea] border-l-4 border-l-[#003366] bg-white p-5">
            <h3 className="text-[18px] font-semibold text-[#003366]">Missions</h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#33485e]">
              <li>Structurer les programmes d'innovation académique.</li>
              <li>Renforcer les synergies entre établissements UCA.</li>
              <li>Accompagner la valorisation scientifique et technologique.</li>
            </ul>
          </aside>
        </section>

        <section className="border-y border-[#dde3ea] bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-12">
            <SectionHeading title="Structure / Organisation" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {organizationItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-sm border border-[#dde3ea] bg-white p-4 transition-colors duration-200 ease-in-out hover:bg-[#f4f6f9]"
                >
                  <OutlineIcon />
                  <h3 className="mt-3 text-[16px] font-semibold text-[#003366]">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#44586d]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-12">
          <SectionHeading title="Domaines de recherche" />
          <div className="space-y-3">
            {researchDomains.map((domain) => (
              <article key={domain.title} className="border border-[#dde3ea] border-l-4 border-l-[#003366] bg-white px-4 py-4">
                <div className="flex items-start gap-3">
                  <OutlineIcon />
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#003366]">{domain.title}</h3>
                    <p className="mt-1 text-[14px] leading-6 text-[#44586d]">{domain.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-[#dde3ea] bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-12">
            <SectionHeading title="Actualités" />
            <div className="border border-[#dde3ea] bg-white">
              {newsItems.map((news) => (
                <article key={news.title} className="flex gap-4 border-b border-[#dde3ea] p-4 last:border-b-0">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#dde3ea] bg-[#f4f6f9] text-[12px] text-[#5d6c7a]">
                    80×80
                  </div>
                  <div>
                    <p className="text-[13px] text-[#5d6c7a]">{news.date}</p>
                    <a
                      href="#"
                      className="mt-1 inline-block text-[16px] font-semibold text-[#003366] transition-colors duration-200 ease-in-out hover:text-[#c8102e]"
                    >
                      {news.title}
                    </a>
                    <p className="mt-1 max-w-[820px] text-[14px] leading-6 text-[#44586d]">{news.summary}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="#"
                className="inline-block rounded-sm border border-[#003366] px-5 py-2 text-[14px] font-semibold text-[#003366] transition-colors duration-200 ease-in-out hover:bg-[#f4f6f9]"
              >
                Voir toutes les actualités
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-12">
          <SectionHeading title="Projets de recherche" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.code} className="rounded-sm border border-[#dde3ea] border-t-4 border-t-[#003366] bg-white p-5">
                <h3 className="text-[17px] font-semibold text-[#003366]">{project.title}</h3>
                <p className="mt-3 text-[14px] text-[#44586d]">
                  Code projet : <span className="font-semibold">{project.code}</span>
                </p>
                <p className="mt-1 text-[14px] text-[#44586d]">Laboratoire : {project.lab}</p>
                <p className="mt-1 text-[14px] text-[#44586d]">Statut : {project.status}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#003366] text-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
          <section>
            <p className="text-[22px] font-semibold">Smart Inov</p>
            <p className="mt-3 text-[14px] leading-6 text-white/85">
              Portail institutionnel d'innovation affilié à l'Université Cadi Ayyad, orienté recherche, formation et collaboration.
            </p>
          </section>
          <section>
            <h3 className="text-[16px] font-semibold">Liens rapides</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-white/85">
              <li>Accueil</li>
              <li>Présentation</li>
              <li>Actualités</li>
              <li>Contact</li>
            </ul>
          </section>
          <section>
            <h3 className="text-[16px] font-semibold">Établissements</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-white/85">
              <li>ENSA Marrakech</li>
              <li>Facultés UCA</li>
              <li>Laboratoires</li>
              <li>Institutions partenaires</li>
            </ul>
          </section>
          <section>
            <h3 className="text-[16px] font-semibold">Contact</h3>
            <address className="mt-3 space-y-2 text-[14px] not-italic text-white/85">
              <p>Avenue Abdelkrim Khattabi, Marrakech</p>
              <p>contact@smartinov.uca.ma</p>
              <p>+212 5 24 43 46 00</p>
            </address>
          </section>
        </div>
        <div className="border-t border-white/30">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-3 px-4 py-4 text-[13px] text-white/85 md:flex-row md:items-center">
            <p>© 2026 Smart Inov · Université Cadi Ayyad</p>
            <div className="flex gap-2">
              <span className="rounded-sm border border-white/40 px-2 py-1">CNRST</span>
              <span className="rounded-sm border border-white/40 px-2 py-1">MESRFC</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
