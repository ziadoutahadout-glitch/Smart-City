const news = [
  {
    category: "Actualités",
    title: "Ouverture des candidatures au programme doctoral international",
    date: "15 mai 2026",
  },
  {
    category: "Recherche",
    title: "Nouvelle plateforme de collaboration en sciences appliquées",
    date: "12 mai 2026",
  },
  {
    category: "Formation",
    title: "Lancement des stages en entreprise 2026–2027",
    date: "10 mai 2026",
  },
];

const sidebarNews = [
  { title: "Calendrier des examens : tout ce qu'il faut savoir", date: "18 mai 2026" },
  { title: "Bourses de mobilité académique ouvertes", date: "15 mai 2026" },
  { title: "Journée de l'innovation : 22 mai à 14h", date: "14 mai 2026" },
  { title: "Convention avec trois universités partenaires signée", date: "10 mai 2026" },
  { title: "Appel à projets étudiants — Clôture 31 mai", date: "8 mai 2026" },
  { title: "Séminaire : IA et transformation numérique", date: "5 mai 2026" },
];

const navMenu = {
  universite: [
    { title: "Présentation", items: ["Historique", "Missions", "Mot du Recteur"] },
    { title: "Gouvernance", items: ["Présidence", "Organigramme", "Conseils"] },
    { title: "Réseau", items: ["Établissements", "Partenariats", "Alumni"] },
  ],
  recherche: [
    { title: "Structures", items: ["Laboratoires", "Équipes", "Publications"] },
    { title: "Doctorat", items: ["Écoles doctorales", "Bourses", "Thèses"] },
  ],
};

const stats = [
  { value: "8500+", label: "Étudiants actifs" },
  { value: "45", label: "Laboratoires" },
  { value: "150+", label: "Partenaires" },
  { value: "12", label: "Établissements" },
];

const institutions = [
  "ENSA Marrakech",
  "FST Gueliz",
  "FS Semlalia",
  "Faculté de Médecine",
  "EST Essaouira",
  "ENCG Marrakech",
];

const research = [
  { title: "Laboratoires de recherche", description: "8 laboratoires certifiés CNRST menant des projets de recherche appliquée" },
  { title: "Pôles d'innovation", description: "Initiatives en IA, systèmes intelligents et transformation numérique" },
];

function LogoIcon() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded border border-[#d7dee7] bg-white">
      <span className="text-[12px] font-bold text-[#1a3a6b]">UCA</span>
    </div>
  );
}

function IconBuildingColumns() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#1a3a6b]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="3" height="14" />
      <rect x="9" y="3" width="3" height="16" />
      <rect x="15" y="7" width="3" height="12" />
      <line x1="2" y1="19" x2="22" y2="19" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] font-sans text-[#2c3e50]">
      {/* HEADER */}
      <header className="border-b border-[#dde3ea] bg-white">
        {/* Top bar */}
        <div className="border-b border-[#dde3ea] bg-[#f4f6f8]">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-2 text-[12px]">
            <div className="flex items-center gap-3 text-[#2c3e50]">
              <a href="#" className="hover:text-[#1a3a6b]">
                Français
              </a>
              <span className="text-[#aaa]">|</span>
              <a href="#" className="hover:text-[#1a3a6b]">
                English
              </a>
            </div>
            <a href="#" className="font-semibold text-[#1a3a6b] hover:underline">
              Espace Étudiants
            </a>
          </div>
        </div>

        {/* Logo & Search */}
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <LogoIcon />
            <div>
              <p className="text-[24px] font-semibold text-[#1a3a6b]">Smart Inov | UCA</p>
              <p className="text-[12px] text-[#5f6f80]">Université Cadi Ayyad</p>
            </div>
          </div>
          <div className="w-full lg:w-[280px]">
            <input
              type="search"
              placeholder="Rechercher..."
              className="w-full border border-[#dde3ea] bg-white px-3 py-2 text-[14px] text-[#2c3e50] outline-none"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="border-t border-[#dde3ea] bg-white">
          <div className="mx-auto max-w-[1200px] overflow-x-auto px-4">
            <ul className="flex min-w-max items-stretch text-[15px] font-semibold text-[#1a3a6b]">
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 hover:bg-[#f4f6f8]">
                  Accueil
                </a>
              </li>
              <li className="group relative border-r border-[#dde3ea]">
                <button className="block w-full px-4 py-3 text-left hover:bg-[#f4f6f8]">
                  Université ▾
                </button>
                <div className="invisible absolute left-0 top-full z-20 border border-[#dde3ea] bg-white opacity-0 group-hover:visible group-hover:opacity-100">
                  <div className="grid w-[700px] grid-cols-3">
                    {navMenu.universite.map((col) => (
                      <div key={col.title} className="border-r border-[#dde3ea] p-3 last:border-r-0">
                        <h4 className="mb-2 text-[13px] font-semibold text-[#1a3a6b]">{col.title}</h4>
                        <ul className="space-y-1 text-[13px] font-normal text-[#2c3e50]">
                          {col.items.map((item) => (
                            <li key={item}>
                              <a href="#" className="hover:text-[#1a3a6b]">
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 hover:bg-[#f4f6f8]">
                  Formations ▾
                </a>
              </li>
              <li className="group relative border-r border-[#dde3ea]">
                <button className="block w-full px-4 py-3 text-left hover:bg-[#f4f6f8]">
                  Recherche ▾
                </button>
                <div className="invisible absolute left-0 top-full z-20 border border-[#dde3ea] bg-white opacity-0 group-hover:visible group-hover:opacity-100">
                  <div className="grid w-[520px] grid-cols-2">
                    {navMenu.recherche.map((col) => (
                      <div key={col.title} className="border-r border-[#dde3ea] p-3 last:border-r-0">
                        <h4 className="mb-2 text-[13px] font-semibold text-[#1a3a6b]">{col.title}</h4>
                        <ul className="space-y-1 text-[13px] font-normal text-[#2c3e50]">
                          {col.items.map((item) => (
                            <li key={item}>
                              <a href="#" className="hover:text-[#1a3a6b]">
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              <li className="border-r border-[#dde3ea]">
                <a href="#" className="block px-4 py-3 hover:bg-[#f4f6f8]">
                  Actualités
                </a>
              </li>
              <li>
                <a href="#" className="block px-4 py-3 hover:bg-[#f4f6f8]">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <main>
        {/* Banner */}
        <section className="border-b border-[#dde3ea] bg-[#1a3a6b] text-white">
          <div className="mx-auto max-w-[1200px] px-4 py-12">
            <p className="text-[13px] text-white/80">Accueil</p>
            <h1 className="mt-2 text-[40px] font-semibold">Université Cadi Ayyad</h1>
            <p className="mt-3 max-w-[700px] text-[16px] leading-8 text-white/90">
              Plateforme d'excellence académique, de recherche appliquée et d'innovation numérique au service de l'enseignement
              supérieur et du territoire.
            </p>
          </div>
        </section>

        {/* News Grid + Sidebar */}
        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[1fr_280px]">
          <div>
            {/* Featured + News */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <article className="border border-[#dde3ea] bg-white md:col-span-2">
                <div className="h-[240px] border-b border-[#dde3ea] bg-[#e5ebf2]" />
                <div className="p-4">
                  <span className="inline-block border border-[#dde3ea] bg-[#f4f6f8] px-2 py-1 text-[12px] font-semibold text-[#1a3a6b]">
                    À la une
                  </span>
                  <h2 className="mt-3 text-[22px] font-semibold leading-tight text-[#1a3a6b]">
                    L'excellence au cœur des formations et de la recherche
                  </h2>
                  <p className="mt-2 text-[13px] text-[#5f6f80]">17 mai 2026</p>
                </div>
              </article>

              {news.map((item) => (
                <article key={item.title} className="border border-[#dde3ea] bg-white">
                  <div className="h-[150px] border-b border-[#dde3ea] bg-[#e5ebf2]" />
                  <div className="p-3">
                    <p className="text-[12px] text-[#5f6f80]">{item.category}</p>
                    <h3 className="mt-2 text-[16px] font-semibold leading-tight text-[#1a3a6b]">{item.title}</h3>
                    <p className="mt-1 text-[12px] text-[#5f6f80]">{item.date}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Presentation Section */}
            <section className="mt-6 border border-[#dde3ea] bg-white p-5">
              <h2 className="border-b border-[#dde3ea] pb-3 text-[22px] font-semibold text-[#1a3a6b]">
                Qui sommes-nous ?
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-[140px_1fr]">
                <div className="h-[140px] border border-[#dde3ea] bg-[#f4f6f8]" />
                <div className="text-[15px] leading-7 text-[#2c3e50]">
                  <p>
                    L'Université Cadi Ayyad est une institution d'enseignement supérieur reconnue pour son excellence académique et
                    sa contribution à la recherche scientifique appliquée.
                  </p>
                  <a href="#" className="mt-3 inline-block font-semibold text-[#1a3a6b] hover:underline">
                    Lire la suite →
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar - AVIS */}
          <aside className="h-fit border border-[#dde3ea] bg-white">
            <div className="border-b border-[#dde3ea] bg-[#c0392b] px-4 py-2 text-[13px] font-semibold text-white">
              ⓘ AVIS
            </div>
            <div className="divide-y divide-[#dde3ea] p-3">
              {sidebarNews.map((item) => (
                <div key={item.title} className="py-3 first:pt-0">
                  <h4 className="text-[14px] font-semibold leading-tight text-[#1a3a6b]">{item.title}</h4>
                  <p className="mt-1 text-[12px] text-[#5f6f80]">{item.date}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        {/* Key Stats */}
        <section className="border-y border-[#dde3ea] bg-white py-10">
          <div className="mx-auto max-w-[1200px] px-4">
            <h2 className="mb-8 text-[28px] font-semibold text-[#1a3a6b]">Chiffres clés</h2>
            <div className="grid grid-cols-1 border border-[#dde3ea] md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`p-6 text-center ${idx < stats.length - 1 && idx % 2 === 0 ? "md:border-r md:border-[#dde3ea]" : ""} ${
                    idx < stats.length - 2 ? "lg:border-r lg:border-[#dde3ea]" : ""
                  }`}
                >
                  <p className="text-[44px] font-semibold text-[#c0392b]">{stat.value}</p>
                  <p className="mt-2 text-[13px] text-[#5f6f80]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Institutions Grid */}
        <section className="mx-auto max-w-[1200px] px-4 py-10">
          <h2 className="mb-6 text-[28px] font-semibold text-[#1a3a6b]">Nos établissements</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {institutions.map((name) => (
              <article key={name} className="border border-[#dde3ea] bg-white p-3 text-center">
                <div className="mb-3 flex h-24 items-center justify-center border border-[#dde3ea] bg-[#f4f6f8]">
                  <IconBuildingColumns />
                </div>
                <p className="text-[12px] font-semibold text-[#1a3a6b]">{name}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Research Section */}
        <section className="border-y border-[#dde3ea] bg-white py-10">
          <div className="mx-auto max-w-[1200px] px-4">
            <h2 className="mb-6 text-[28px] font-semibold text-[#1a3a6b]">Recherche et innovation</h2>
            <div className="space-y-4">
              {research.map((item) => (
                <article key={item.title} className="border border-[#dde3ea] p-5">
                  <h3 className="text-[18px] font-semibold text-[#1a3a6b]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-[#2c3e50]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1a3a6b] text-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
          <section>
            <p className="text-[18px] font-semibold">Université Cadi Ayyad</p>
            <p className="mt-2 text-[14px] leading-6 text-white/80">Portail institutionnel dédié à l'excellence académique et l'innovation.</p>
          </section>
          <section>
            <h3 className="text-[15px] font-semibold">Accès rapide</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-white/80">
              <li>
                <a href="#" className="hover:text-white">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Formations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Recherche
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Établissements
                </a>
              </li>
            </ul>
          </section>
          <section>
            <h3 className="text-[15px] font-semibold">Ressources</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-white/80">
              <li>
                <a href="#" className="hover:text-white">
                  Espace Étudiants
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Portail de Recherche
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Offres d'emploi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Agenda
                </a>
              </li>
            </ul>
          </section>
          <section>
            <h3 className="text-[15px] font-semibold">Contact</h3>
            <address className="mt-3 space-y-2 text-[14px] not-italic text-white/80">
              <p>Avenue Abdelkrim Khattabi</p>
              <p>40000 Marrakech</p>
              <p className="mt-3">contact@uca.ma</p>
              <p>+212 5 24 43 46 00</p>
            </address>
          </section>
        </div>
        <div className="border-t border-white/20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-4 text-[12px] text-white/70 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Université Cadi Ayyad. Tous droits réservés.</p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-white">
                Politique de confidentialité
              </a>
              <span>·</span>
              <a href="#" className="hover:text-white">
                Mentions légales
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
