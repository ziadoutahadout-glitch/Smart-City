const mainNews = [
  {
    category: "Innovation",
    title: "Lancement de Smart Inov 2026 : coordination institutionnelle UCA",
    date: "17 mai 2026",
  },
  {
    category: "Recherche",
    title: "Programme inter-établissements en IA appliquée et systèmes intelligents",
    date: "10 mai 2026",
  },
  {
    category: "Formation",
    title: "Nouveaux ateliers de prototypage pour les étudiants ingénieurs",
    date: "5 mai 2026",
  },
];

const sidebarNews = [
  "Avis d'ouverture des candidatures au cycle Smart Inov",
  "Calendrier des séminaires scientifiques du semestre",
  "Convention de partenariat avec les laboratoires associés",
  "Réunion de coordination UCA–ENSA sur les projets numériques",
  "Publication des résultats de l'appel à projets étudiants",
  "Note d'information relative aux activités de terrain",
];

const megaMenu = {
  university: [
    {
      title: "Université",
      items: ["Présentation", "Mot du Président", "Chiffres clés", "Historique"],
    },
    {
      title: "Gouvernance",
      items: ["Présidence", "Organigramme", "Instances de Gouvernance"],
    },
    {
      title: "Réseau",
      items: ["Établissements", "UCA Numérique", "Code212", "Alumni"],
    },
  ],
  research: [
    {
      title: "Structures",
      items: ["Laboratoires", "Études doctorales", "Publications", "Post-Doctoral"],
    },
    {
      title: "Dispositifs",
      items: ["Plateformes", "Projets financés", "Coopération scientifique"],
    },
  ],
};

const institutions = ["ENSA Marrakech", "FST Gueliz", "FS Semlalia", "Faculté de Médecine", "EST Essaouira", "ENCG Marrakech"];

const stats = [
  { value: "200+", label: "Étudiants impliqués" },
  { value: "12", label: "Projets actifs" },
  { value: "8", label: "Laboratoires partenaires" },
  { value: "15", label: "Partenaires institutionnels" },
];

const researchProjects = [
  {
    title: "Plateforme de supervision énergétique des campus",
    code: "#SI-2024-07",
    lab: "Laboratoire Systèmes Intelligents",
    status: "En cours · 2024-2026",
  },
  {
    title: "Dispositif IoT pour la mesure environnementale académique",
    code: "#SI-2025-03",
    lab: "Laboratoire Réseaux et Objets Connectés",
    status: "En cours · 2025-2026",
  },
  {
    title: "Aide à la décision pour la gouvernance universitaire",
    code: "#SI-2024-11",
    lab: "Laboratoire Data & Systèmes d'Information",
    status: "En cours · 2024-2026",
  },
];

function LogoMark() {
  return (
    <div className="flex h-14 w-14 items-center justify-center border border-[#d7dee7] bg-white">
      <span className="text-[13px] font-semibold text-[#1a3a6b]">UCA</span>
    </div>
  );
}

function OutlineIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#1a3a6b]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" />
      <path d="M8 8h8M8 12h8M8 16h6" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] font-sans text-[#2c3e50]">
      <header className="border-b border-[#dde3ea] bg-white">
        <div className="border-b border-[#dde3ea] bg-[#f4f6f8]">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-2 text-[12px]">
            <div className="flex items-center gap-3 text-[#2c3e50]">
              <a href="#">Français</a>
              <span>|</span>
              <a href="#">English</a>
            </div>
            <a href="#" className="font-semibold text-[#1a3a6b]">
              Espace Étudiants
            </a>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <LogoMark />
            <div>
              <p className="text-[26px] font-semibold leading-none text-[#1a3a6b]">Smart Inov</p>
              <p className="mt-1 text-[12px] text-[#5f6f80]">Initiative d'Innovation Numérique de l'UCA</p>
            </div>
          </div>
          <div className="w-full lg:w-[320px]">
            <label className="sr-only" htmlFor="search-input">
              Recherche
            </label>
            <input
              id="search-input"
              type="search"
              placeholder="Rechercher..."
              className="w-full border border-[#dde3ea] bg-white px-3 py-2 text-[14px] text-[#2c3e50] outline-none"
            />
          </div>
        </div>

        <nav className="border-t border-[#dde3ea] bg-white">
          <div className="mx-auto max-w-[1200px] overflow-x-auto px-4">
            <ul className="flex min-w-max items-stretch text-[15px] text-[#1a3a6b]">
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 font-semibold">
                  Accueil
                </a>
              </li>
              <li className="group relative border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 font-semibold">
                  L'école ▾
                </a>
                <div className="invisible absolute left-0 top-full z-20 w-[720px] border border-[#dde3ea] bg-white opacity-0 group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-3 gap-0">
                    {megaMenu.university.map((col) => (
                      <div key={col.title} className="border-r border-[#dde3ea] p-3 last:border-r-0">
                        <h3 className="mb-2 text-[14px] font-semibold text-[#1a3a6b]">{col.title}</h3>
                        <ul className="space-y-1 text-[13px] text-[#2c3e50]">
                          {col.items.map((item) => (
                            <li key={item}>
                              <a href="#">{item}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 font-semibold">
                  Formations ▾
                </a>
              </li>
              <li className="group relative border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 font-semibold">
                  Recherche ▾
                </a>
                <div className="invisible absolute left-0 top-full z-20 w-[520px] border border-[#dde3ea] bg-white opacity-0 group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2">
                    {megaMenu.research.map((col) => (
                      <div key={col.title} className="border-r border-[#dde3ea] p-3 last:border-r-0">
                        <h3 className="mb-2 text-[14px] font-semibold text-[#1a3a6b]">{col.title}</h3>
                        <ul className="space-y-1 text-[13px] text-[#2c3e50]">
                          {col.items.map((item) => (
                            <li key={item}>
                              <a href="#">{item}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 font-semibold">
                  Actualités ▾
                </a>
              </li>
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 font-semibold">
                  Vie estudiantine ▾
                </a>
              </li>
              <li>
                <a href="#" className="block px-4 py-3 font-semibold">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <main>
        <section className="border-b border-[#dde3ea] bg-[#1a3a6b]">
          <div className="mx-auto max-w-[1200px] px-4 py-10 text-white">
            <p className="text-[13px]">Accueil &gt; Innovation &gt; Smart Inov</p>
            <h1 className="mt-3 text-[34px] font-semibold">Smart Inov</h1>
            <p className="mt-2 max-w-[780px] text-[15px]">
              Portail institutionnel dédié à l'innovation numérique, à la recherche appliquée et à la coordination des initiatives
              académiques de l'Université Cadi Ayyad.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <article className="border border-[#dde3ea] bg-white md:col-span-2">
                <div className="h-[260px] border-b border-[#dde3ea] bg-[#dfe6ee]" />
                <div className="p-4">
                  <span className="inline-block border border-[#dde3ea] bg-[#f4f6f8] px-2 py-1 text-[12px] text-[#2c3e50]">
                    Institutionnel
                  </span>
                  <h2 className="mt-2 text-[22px] font-semibold text-[#1a3a6b]">
                    Smart Inov renforce la gouvernance numérique de l'écosystème UCA
                  </h2>
                </div>
              </article>

              {mainNews.map((item) => (
                <article key={item.title} className="border border-[#dde3ea] bg-white">
                  <div className="h-[150px] border-b border-[#dde3ea] bg-[#e5ebf2]" />
                  <div className="p-3">
                    <p className="text-[12px] text-[#5f6f80]">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="mt-1 text-[17px] font-semibold text-[#1a3a6b]">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>

            <section className="mt-6 border border-[#dde3ea] bg-white p-4">
              <h2 className="border-b border-[#dde3ea] pb-2 text-[24px] font-semibold text-[#1a3a6b]">Mot du directeur</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr]">
                <div className="h-[200px] border border-[#dde3ea] bg-[#f4f6f8]" />
                <div>
                  <p className="text-[18px] font-semibold text-[#1a3a6b]">Pr. Youssef El Idrissi</p>
                  <p className="text-[13px] text-[#5f6f80]">Directeur académique Smart Inov</p>
                  <p className="mt-3 text-[15px] leading-7">
                    Smart Inov s'inscrit dans la dynamique stratégique de l'Université Cadi Ayyad pour structurer l'innovation,
                    renforcer la recherche appliquée et consolider les passerelles entre formation et écosystème territorial.
                  </p>
                  <a href="#" className="mt-3 inline-block text-[14px] font-semibold text-[#1a3a6b]">
                    Lire la suite
                  </a>
                </div>
              </div>
            </section>

            <section className="mt-6 border border-[#dde3ea] bg-white p-4">
              <h2 className="border-b border-[#dde3ea] pb-2 text-[24px] font-semibold text-[#1a3a6b]">Nos valeurs</h2>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-[15px] leading-7">
                <li>Excellence académique et rigueur scientifique</li>
                <li>Innovation responsable et impact territorial</li>
                <li>Coopération interdisciplinaire et ouverture institutionnelle</li>
              </ul>
            </section>
          </div>

          <aside className="border border-[#dde3ea] bg-white">
            <div className="border-b border-[#dde3ea] bg-[#c0392b] px-4 py-2 text-[14px] font-semibold text-white">AVIS</div>
            <div className="p-3">
              <ul className="space-y-3">
                {sidebarNews.map((title) => (
                  <li key={title} className="border-b border-[#dde3ea] pb-3 last:border-b-0 last:pb-0">
                    <div className="mb-2 h-[120px] w-full border border-[#dde3ea] bg-[#f4f6f8]" />
                    <h3 className="text-[15px] font-semibold leading-6 text-[#1a3a6b]">{title}</h3>
                    <p className="mt-1 text-[13px] text-[#5f6f80]">8 mars 2026</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="border-y border-[#dde3ea] bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-10">
            <h2 className="mb-5 text-[28px] font-semibold text-[#1a3a6b]">Chiffres clés</h2>
            <div className="grid grid-cols-1 border border-[#dde3ea] md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <article key={stat.label} className={`p-6 text-center ${index !== stats.length - 1 ? "lg:border-r lg:border-[#dde3ea]" : ""}`}>
                  <p className="text-[40px] font-semibold leading-none text-[#c0392b]">{stat.value}</p>
                  <p className="mt-2 text-[14px] text-[#5f6f80]">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-10">
          <h2 className="mb-5 text-[28px] font-semibold text-[#1a3a6b]">Établissements</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {institutions.map((item) => (
              <article key={item} className="border border-[#dde3ea] bg-white p-3 text-center">
                <div className="mb-3 flex h-20 items-center justify-center border border-[#dde3ea] bg-[#f4f6f8]">
                  <OutlineIcon />
                </div>
                <p className="text-[13px] font-semibold text-[#1a3a6b]">{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-[#dde3ea] bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-10">
            <h2 className="mb-5 text-[28px] font-semibold text-[#1a3a6b]">Recherche</h2>
            <div className="space-y-3">
              <article className="border border-[#dde3ea] p-4">
                <h3 className="text-[18px] font-semibold text-[#1a3a6b]">Laboratoires labellisés CNRST</h3>
                <p className="mt-2 text-[15px] leading-7">
                  Les équipes Smart Inov s'appuient sur des laboratoires reconnus pour conduire des projets de recherche appliquée,
                  de transfert et de valorisation scientifique.
                </p>
              </article>
              <article className="border border-[#dde3ea] p-4">
                <h3 className="text-[18px] font-semibold text-[#1a3a6b]">Axes prioritaires</h3>
                <ul className="mt-2 list-disc space-y-2 pl-6 text-[15px] leading-7">
                  <li>Intelligence artificielle et science des données</li>
                  <li>Systèmes connectés et infrastructures numériques</li>
                  <li>Transformation digitale des services académiques</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-10">
          <h2 className="mb-5 text-[28px] font-semibold text-[#1a3a6b]">Projets de recherche</h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {researchProjects.map((project) => (
              <article key={project.code} className="border border-[#dde3ea] border-t-4 border-t-[#1a3a6b] bg-white p-4">
                <h3 className="text-[17px] font-semibold text-[#1a3a6b]">{project.title}</h3>
                <p className="mt-3 text-[14px]">Code projet : {project.code}</p>
                <p className="mt-1 text-[14px]">Laboratoire : {project.lab}</p>
                <p className="mt-1 text-[14px]">Statut : {project.status}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#1a3a6b] text-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
          <section>
            <p className="text-[22px] font-semibold">Smart Inov</p>
            <p className="mt-3 text-[14px] leading-7 text-white/90">
              Extension institutionnelle du portail académique UCA dédiée à l'innovation numérique.
            </p>
          </section>
          <section>
            <h3 className="text-[16px] font-semibold">Liens rapides</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-white/90">
              <li>Accueil</li>
              <li>Présentation</li>
              <li>Recherche</li>
              <li>Contact</li>
            </ul>
          </section>
          <section>
            <h3 className="text-[16px] font-semibold">Établissements</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-white/90">
              <li>ENSA Marrakech</li>
              <li>Facultés UCA</li>
              <li>Laboratoires UCA</li>
              <li>Écoles doctorales</li>
            </ul>
          </section>
          <section>
            <h3 className="text-[16px] font-semibold">Contact</h3>
            <address className="mt-3 space-y-2 text-[14px] not-italic text-white/90">
              <p>Avenue Abdelkrim Khattabi, Marrakech</p>
              <p>smartinov@uca.ma</p>
              <p>+212 5 24 43 46 00</p>
            </address>
          </section>
        </div>
        <div className="border-t border-white/25">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-4 text-[13px] text-white/90 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Université Cadi Ayyad — Smart Inov</p>
            <div className="flex gap-2">
              <span className="border border-white/35 px-2 py-1">CNRST</span>
              <span className="border border-white/35 px-2 py-1">MESRFC</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
