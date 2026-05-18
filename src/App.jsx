import { useState, useEffect } from 'react'

const featuredNews = {
  id: 0,
  title: "Lancement Officiel de l'Initiative Smart City UCA 2026",
  category: "Actualité Majeure",
  date: "18 Mai 2026",
  image: "https://www.uca.ma/uploads/settings/main-op.jpg",
  excerpt: "L'Université Cadi Ayyad officialise son projet transformateur de Smart City.",
  content: "L'Université Cadi Ayyad lance son initiative majeure de Smart City, un projet ambitieux visant à transformer l'écosystème urbain de Marrakech à travers l'innovation, la durabilité et les technologies numériques. Ce projet stratégique regroupe les meilleures ressources académiques, les laboratoires de recherche et les partenaires technologiques pour développer des solutions intelligentes aux défis urbains contemporains.",
  fullDescription: "Cette initiative représente un engagement fort de l'UCA envers le développement durable et l'innovation urbaine. Elle mobilise plus de 45 laboratoires de recherche, 1800 professeurs et 120 000 étudiants autour d'un objectif commun : créer les villes intelligentes de demain. Le projet couvre quatre piliers majeurs : Infrastructure, Mobilité, Énergie et Gouvernance."
}

const news = [
  {
    id: 1,
    title: "Programme Intensif de Formation en Technologie Urbaine",
    category: "Formation",
    date: "15 Mai 2026",
    image: "https://images.unsplash.com/photo-1516979187457-635ffe35ff15?w=600&h=400&fit=crop&q=80",
    content: "Nouveau programme diplômant combinant enseignement académique d'excellence et apprentissage pratique sur des projets réels de smart cities. Spécialisations en IoT, IA urbaine et solutions numériques pour les villes du futur."
  },
  {
    id: 2,
    title: "Séminaire International: Durabilité & Innovation Urbaine",
    category: "Événement",
    date: "12 Mai 2026",
    image: "https://images.unsplash.com/photo-1540575467063-178dd50afd94?w=600&h=400&fit=crop&q=80",
    content: "Séminaire rassemblant experts mondiaux, chercheurs et innovateurs pour débattre de l'intégration de la durabilité dans les projets de smart cities. Échanges sur les meilleures pratiques et opportunités de collaboration."
  },
  {
    id: 3,
    title: "Appel à Projets - Innovations Numériques 2026",
    category: "Appel à Projets",
    date: "10 Mai 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&q=80",
    content: "L'UCA invite étudiants et chercheurs à soumettre leurs projets innovants en technologies urbaines. Financement garanti et accompagnement pour les meilleurs projets sélectionnés."
  },
]

const pillars = [
  { 
    title: "Infrastructure", 
    desc: "Villes intelligentes et connectées pour le bien-être urbain",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    color: "#FF6B6B"
  },
  { 
    title: "Mobilité", 
    desc: "Transports durables et solutions numériques innovantes",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    color: "#4ECDC4"
  },
  { 
    title: "Énergie", 
    desc: "Gestion intelligente des ressources et efficacité énergétique",
    image: "https://images.unsplash.com/photo-1509391366360-2e938aa1ef14?w=600&h=400&fit=crop",
    color: "#FFD93D"
  },
  { 
    title: "Gouvernance", 
    desc: "Services numériques accessibles et gouvernance transparente",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    color: "#6BCB77"
  },
]

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeNav, setActiveNav] = useState('Accueil')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    setActiveNav(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff', fontFamily: "'Inter', 'Almarai', sans-serif", color: '#262626' }}>
      {/* TOPBAR */}
      <div style={{ backgroundColor: '#262626', padding: '0.5rem 1rem', fontSize: '12px', display: 'flex', justifyContent: 'flex-end', gap: '1.2rem' }}>
        <a href="#" style={{ color: '#ccc', textDecoration: 'none', transition: 'all 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => { e.target.style.color = '#C67037'; e.target.style.textDecoration = 'underline' }} onMouseLeave={(e) => { e.target.style.color = '#ccc'; e.target.style.textDecoration = 'none' }}>Français</a>
        <span style={{ color: '#666' }}>|</span>
        <a href="#" style={{ color: '#ccc', textDecoration: 'none', transition: 'all 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => { e.target.style.color = '#C67037'; e.target.style.textDecoration = 'underline' }} onMouseLeave={(e) => { e.target.style.color = '#ccc'; e.target.style.textDecoration = 'none' }}>English</a>
        <span style={{ color: '#666' }}>|</span>
        <a href="#contact" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.target.style.color = '#C67037'} onMouseLeave={(e) => e.target.style.color = '#ccc'}>Contact</a>
      </div>

      {/* HEADER */}
      <header style={{ 
        backgroundColor: '#fff', 
        borderBottom: '1px solid #D9D9D9', 
        position: 'sticky', 
        top: 0, 
        zIndex: 50, 
        boxShadow: isScrolled ? '0 4px 12px rgba(0,0,0,0.1)' : '0 2px 4px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.3s'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '1rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', cursor: 'pointer' }}>
            <img src="/uca-logo.jpg" alt="UCA Marrakech Smart City" style={{ height: '50px', objectFit: 'contain', transition: 'transform 0.3s' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'} />
          </a>

          {/* Desktop Navigation */}
          <nav style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
            {['Accueil', 'Projets', 'Formation', 'Actualités'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                style={{
                  color: activeNav === item ? '#C67037' : '#262626',
                  textDecoration: 'none',
                  fontWeight: activeNav === item ? 600 : 500,
                  fontSize: '0.95rem',
                  border: 'none',
                  backgroundColor: 'transparent',
                  borderBottom: activeNav === item ? '2px solid #C67037' : '2px solid transparent',
                  paddingBottom: '0.3rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  if (activeNav !== item) {
                    e.target.style.borderBottom = '2px solid #C67037'
                    e.target.style.color = '#C67037'
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeNav !== item) {
                    e.target.style.borderBottom = '2px solid transparent'
                    e.target.style.color = '#262626'
                  }
                }}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <button
            style={{
              backgroundColor: '#C67037',
              color: '#fff',
              padding: '10px 24px',
              border: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s',
              borderRadius: '3px'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#A85729'
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 4px 12px rgba(198,112,55,0.3)'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#C67037'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = 'none'
            }}
          >
            S'Inscrire
          </button>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div style={{ backgroundColor: '#f9f9f9', padding: '0.8rem 1rem', fontSize: '0.85rem', borderBottom: '1px solid #D9D9D9' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', color: '#6f6f6f' }}>
          <a href="#" style={{ color: '#C67037', textDecoration: 'none', cursor: 'pointer' }}>Accueil</a>
          <span style={{ margin: '0 0.5rem' }}>›</span>
          <span>Initiative Smart City</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <section id="Accueil" style={{ backgroundColor: '#262626', color: '#fff', padding: '5rem 1rem', textAlign: 'center', backgroundImage: 'url("https://www.uca.ma/uploads/settings/main-op.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', position: 'relative', minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(38, 38, 38, 0.6)' }}></div>
        <div style={{ maxWidth: '900px', position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, margin: '0 0 1rem 0', lineHeight: 1.3, animation: 'fadeIn 0.8s ease' }}>Université Cadi Ayyad</h1>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 300, margin: '0 0 1.5rem 0', color: '#efefef', animation: 'fadeIn 0.8s ease 0.2s both' }}>Initiative Smart City Marrakech</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: '#d0d0d0', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem', animation: 'fadeIn 0.8s ease 0.4s both' }}>
            Transformer les villes du futur à travers l'innovation, la durabilité et les technologies numériques intelligentes.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', animation: 'fadeIn 0.8s ease 0.6s both' }}>
            <button
              style={{
                backgroundColor: '#C67037',
                color: '#fff',
                padding: '14px 35px',
                border: 'none',
                fontSize: '0.95rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRadius: '3px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#A85729'
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#C67037'
                e.target.style.transform = 'translateY(0)'
              }}
            >
              Découvrir le Projet
            </button>
            <button
              style={{
                backgroundColor: 'transparent',
                color: '#fff',
                padding: '14px 35px',
                border: '1px solid #fff',
                fontSize: '0.95rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRadius: '3px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#fff'
                e.target.style.color = '#262626'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent'
                e.target.style.color = '#fff'
              }}
            >
              En Savoir Plus
            </button>
          </div>
        </div>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* SCROLL INDICATOR */}
      <div style={{ textAlign: 'center', padding: '1rem', animation: 'bounce 2s infinite' }}>
        <span style={{ color: '#C67037', fontSize: '1.5rem' }}>↓</span>
      </div>

      {/* STATS SECTION */}
      <section style={{ backgroundColor: '#f9f9f9', padding: '4rem 1rem', borderTop: '1px solid #D9D9D9', borderBottom: '1px solid #D9D9D9' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, textAlign: 'center', marginBottom: '3rem', color: '#262626' }}>Par Les Chiffres</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {[
              { value: "120K+", label: "Étudiants et Chercheurs" },
              { value: "15", label: "Établissements Partenaires" },
              { value: "45+", label: "Laboratoires de Recherche" },
              { value: "47", label: "Années d'Excellence" }
            ].map((stat, idx) => (
              <div 
                key={idx}
                style={{ 
                  padding: '2.5rem 1.5rem', 
                  transition: 'transform 0.3s', 
                  cursor: 'pointer',
                  borderRadius: '8px',
                  backgroundColor: '#fff',
                  border: '1px solid #E5E5E5'
                }} 
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(198,112,55,0.12)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <p style={{ fontSize: '2.8rem', fontWeight: 700, color: '#C67037', margin: '0 0 0.5rem 0' }}>{stat.value}</p>
                <p style={{ fontSize: '0.95rem', color: '#6f6f6f', margin: 0, fontWeight: 500 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(10px); }
          }
        `}</style>
      </section>

      {/* PILLARS SECTION */}
      <section id="Projets" style={{ backgroundColor: '#fff', padding: '4rem 1rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#262626' }}>Piliers d'Excellence</h2>
          <div style={{ height: '4px', width: '80px', backgroundColor: '#C67037', marginBottom: '2.5rem', borderRadius: '2px' }}></div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  position: 'relative',
                  borderTop: `4px solid ${pillar.color}`,
                  display: 'flex',
                  flexDirection: 'column'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.boxShadow = `0 12px 28px rgba(198,112,55,0.12)`
                  e.currentTarget.style.backgroundColor = '#fafafa'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.backgroundColor = '#fff'
                }}
              >
                {/* Image du Pilier */}
                <div style={{ height: '220px', overflow: 'hidden', backgroundColor: '#e8e8e8', position: 'relative' }}>
                  <img 
                    src={pillar.image} 
                    alt={pillar.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    bottom: 0, 
                    backgroundColor: `${pillar.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    fontSize: '3rem'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                  >
                  </div>
                </div>

                {/* Contenu du Pilier */}
                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, margin: '0 0 0.8rem 0', color: '#262626' }}>{pillar.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: '#6f6f6f', margin: 0, lineHeight: 1.6, flex: 1 }}>{pillar.desc}</p>
                  <div style={{ marginTop: '1.2rem', paddingTop: '1.2rem', borderTop: `1px solid ${pillar.color}40` }}>
                    <a href="#" style={{ color: pillar.color, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.target.style.color = '#262626'; e.target.style.textDecoration = 'underline' }} onMouseLeave={(e) => { e.target.style.color = pillar.color; e.target.style.textDecoration = 'none' }}>En savoir plus →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED NEWS SECTION - HERO */}
      <section id="Actualités" style={{ backgroundColor: '#fff', padding: '3rem 1rem', borderTop: '1px solid #D9D9D9' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#262626' }}>Actualités & Événements</h2>
          <div style={{ height: '4px', width: '80px', backgroundColor: '#C67037', marginBottom: '2.5rem', borderRadius: '2px' }}></div>

          {/* FEATURED NEWS - Large Hero Card */}
          <article
            style={{
              backgroundColor: '#fff',
              borderRadius: '8px',
              overflow: 'hidden',
              marginBottom: '3rem',
              boxShadow: '0 8px 24px rgba(198,112,55,0.12)',
              transition: 'all 0.3s ease',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              cursor: 'pointer',
              borderTop: '4px solid #C67037'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 16px 40px rgba(198,112,55,0.2)'
              e.currentTarget.style.transform = 'translateY(-6px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(198,112,55,0.12)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {/* Featured Image */}
            <div style={{ height: '100%', minHeight: '400px', overflow: 'hidden', backgroundColor: '#e8e8e8', position: 'relative' }}>
              <img 
                src={featuredNews.image} 
                alt={featuredNews.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
            </div>

            {/* Featured Content */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '3rem', backgroundColor: '#fafafa' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <span style={{ backgroundColor: '#C67037', color: '#fff', padding: '0.6rem 1.2rem', fontSize: '0.75rem', fontWeight: 700, borderRadius: '4px', letterSpacing: '0.5px' }}>{featuredNews.category}</span>
                  <span style={{ fontSize: '0.85rem', color: '#999', fontWeight: 500 }}>📅 {featuredNews.date}</span>
                </div>
                <h3 style={{ margin: '0 0 1.2rem 0', fontSize: '1.9rem', fontWeight: 700, color: '#262626', lineHeight: 1.3 }}>{featuredNews.title}</h3>
                <p style={{ margin: '0 0 1.5rem 0', fontSize: '1rem', color: '#6f6f6f', lineHeight: 1.8 }}>{featuredNews.fullDescription}</p>
              </div>
              <a href="#" style={{ display: 'inline-block', color: '#C67037', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => { e.target.style.color = '#A85729'; e.target.style.textDecoration = 'underline' }} onMouseLeave={(e) => { e.target.style.color = '#C67037'; e.target.style.textDecoration = 'none' }}>Lire l'actualité complète →</a>
            </div>
          </article>

          {/* NEWS GRID - 3 Columns */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {news.map((item, idx) => (
              <article
                key={item.id}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transform: 'translateY(0)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)'
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)'
                  e.currentTarget.style.borderColor = '#C67037'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'
                  e.currentTarget.style.borderColor = '#E5E5E5'
                }}
              >
                {item.image && (
                  <div style={{ height: '200px', overflow: 'hidden', backgroundColor: '#e8e8e8', position: 'relative' }}>
                    <img 
                      src={item.image} 
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                      loading="lazy"
                    />
                  </div>
                )}
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.4, color: '#262626', flex: 1 }}>{item.title}</h3>
                    <span style={{ backgroundColor: '#C67037', color: '#fff', padding: '0.4rem 0.7rem', fontSize: '0.7rem', fontWeight: 700, borderRadius: '4px', whiteSpace: 'nowrap' }}>{item.category}</span>
                  </div>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.85rem', color: '#999', fontWeight: 500 }}>📅 {item.date}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#6f6f6f', lineHeight: 1.6, flex: 1 }}>{item.content}</p>
                  <a href="#" style={{ display: 'inline-block', marginTop: '1.2rem', color: '#C67037', textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => { e.target.style.color = '#A85729'; e.target.style.textDecoration = 'underline' }} onMouseLeave={(e) => { e.target.style.color = '#C67037'; e.target.style.textDecoration = 'none' }}>Lire la suite →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{ backgroundColor: '#262626', padding: '4rem 1rem', textAlign: 'center', color: '#fff' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.2rem' }}>Participez à la Transformation</h2>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2.5rem', color: '#d0d0d0' }}>
            Rejoignez l'Initiative Smart City de l'UCA et façonnez l'avenir urbain de Marrakech.
          </p>
          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              style={{
                backgroundColor: '#C67037',
                color: '#fff',
                padding: '14px 32px',
                border: 'none',
                fontSize: '0.95rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRadius: '4px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#A85729'
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#C67037'
                e.target.style.transform = 'translateY(0)'
              }}
            >
              Soumettre un Projet
            </button>
            <button
              style={{
                backgroundColor: 'transparent',
                color: '#fff',
                padding: '14px 32px',
                border: '1px solid #D9D9D9',
                fontSize: '0.95rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRadius: '4px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#fff'
                e.target.style.color = '#262626'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent'
                e.target.style.color = '#fff'
              }}
            >
              Nous Contacter
            </button>
          </div>
        </div>
      </section>

      {/* PARTNERS/COLLABORATORS SECTION */}
      <section style={{ backgroundColor: '#f9f9f9', padding: '4rem 1rem', borderTop: '1px solid #D9D9D9' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#262626', textAlign: 'center' }}>Nos Partenaires Stratégiques</h2>
          <div style={{ height: '4px', width: '80px', backgroundColor: '#C67037', marginBottom: '2.5rem', borderRadius: '2px', margin: '1.2rem auto' }}></div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center', alignItems: 'center' }}>
            {[
              { name: "Université Cadi Ayyad" },
              { name: "Marrakech City Council" },
              { name: "Tech Innovation Hub" },
              { name: "Sustainable Development" },
              { name: "Digital Morocco" },
              { name: "Research Institute" }
            ].map((partner, idx) => (
              <div
                key={idx}
                style={{
                  padding: '2rem',
                  backgroundColor: '#fff',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(198,112,55,0.12)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <p style={{ margin: 0, fontWeight: 600, color: '#262626', fontSize: '0.95rem' }}>{partner.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" style={{ backgroundColor: '#1a1a1a', color: '#ccc', padding: '3rem 1rem 1.5rem', borderTop: '4px solid #C67037' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem', marginBottom: '2rem' }}>
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>UCA Smart City</h4>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#aaa' }}>Initiative de l'Université Cadi Ayyad pour transformer les villes du futur avec innovation et durabilité.</p>
          </div>
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Projets', 'Formation', 'Actualités', 'À Propos'].map((link) => (
                <li key={link} style={{ marginBottom: '0.7rem' }}>
                  <a href="#" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s', fontSize: '0.9rem' }} onMouseEnter={(e) => { e.target.style.color = '#C67037'; e.target.style.textDecoration = 'underline' }} onMouseLeave={(e) => { e.target.style.color = '#ccc'; e.target.style.textDecoration = 'none' }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Contact</h4>
            <p style={{ fontSize: '0.9rem', margin: '0.6rem 0', color: '#aaa' }}>📧 smartcity@uca.ma</p>
            <p style={{ fontSize: '0.9rem', margin: '0.6rem 0', color: '#aaa' }}>📱 +212 5 24 43 46 00</p>
            <p style={{ fontSize: '0.9rem', margin: '0.6rem 0', color: '#aaa' }}>📍 Marrakech, Maroc</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', borderTop: '1px solid #333', paddingTop: '1.5rem', fontSize: '0.85rem', color: '#666' }}>
          <p>© 2026 Université Cadi Ayyad - Smart City Initiative</p>
        </div>
      </footer>
    </div>
  )
}
