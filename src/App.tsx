import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Terminal, 
  Code2, 
  TrendingUp, 
  Award, 
  Briefcase, 
  ExternalLink, 
  Mail, 
  Linkedin, 
  Menu, 
  X,
  CheckCircle2,
  ArrowRight,
  Zap,
  ChevronDown,
  Database
} from 'lucide-react';

// NOTE : J'ai retiré l'importation directe qui causait l'erreur.
// L'image sera chargée via le dossier "public" ou une URL de secours.

const Portfolio = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0B0F19] text-slate-300 selection:bg-indigo-500 selection:text-white font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        
        /* FIX ULTIME DU BACKGROUND */
        html, body, #root {
          background-color: #0B0F19 !important;
          width: 100%;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        body { font-family: 'Outfit', sans-serif; }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .glass-nav {
          background: rgba(11, 15, 25, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .text-glow {
          text-shadow: 0 0 40px rgba(99, 102, 241, 0.3);
        }
        .gradient-text {
          background: linear-gradient(135deg, #818cf8 0%, #c4b5fd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        /* Animation d'apparition de la photo */
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Navigation Responsive */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3 z-50">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-10 h-10 bg-[#0f172a] ring-1 ring-white/10 rounded-lg flex items-center justify-center text-white font-bold text-xl overflow-hidden">
                 OT
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-white leading-none tracking-wide">OLIVIER TANGOPOULOS</h1>
              <p className="text-[10px] text-indigo-400 font-bold tracking-[0.2em] uppercase mt-1">Product Builder</p>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex gap-1 text-sm font-medium items-center bg-white/5 p-1.5 rounded-full border border-white/5">
            {['A propos', 'Méthode', 'Réalisations'].map((item, i) => (
              <button 
                key={i}
                onClick={() => scrollToSection(['about', 'method', 'projects'][i])} 
                className="px-5 py-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all duration-300"
              >
                {item}
              </button>
            ))}
            <button onClick={() => scrollToSection('contact')} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full transition-all shadow-lg shadow-indigo-500/20 font-semibold">
              Contact
            </button>
          </div>

          {/* Mobile Burger Button */}
          <button 
            className="lg:hidden text-white p-2 z-50 bg-white/10 rounded-lg backdrop-blur-md border border-white/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-[#0B0F19]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 text-xl font-medium lg:hidden animate-fade-in">
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-indigo-400">A propos</button>
            <button onClick={() => scrollToSection('method')} className="text-white hover:text-indigo-400">Méthode</button>
            <button onClick={() => scrollToSection('projects')} className="text-white hover:text-indigo-400">Réalisations</button>
            <button onClick={() => scrollToSection('contact')} className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20">
              Me contacter
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></span>
            Disponible pour nouveaux projets
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold text-white tracking-tight mb-8 leading-[0.95] text-glow break-words">
            BUILD.<br />
            <span className="gradient-text">SHIP FAST.</span><br />
            REPEAT.
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto font-light px-4">
            Je combine 10 ans d'entrepreneuriat (Exit Foodette) avec une expertise technique moderne pour transformer vos idées en produits viables en <strong className="text-white">quelques semaines</strong>.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5 w-full px-6 sm:px-0">
            <button onClick={() => scrollToSection('projects')} className="group relative w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-bold rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <span>Voir mes réalisations</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scrollToSection('method')} className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/10 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 group">
              <Code2 size={18} className="text-indigo-400 group-hover:text-white transition-colors" />
              Mon approche
            </button>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-600 hidden sm:block">
            <ChevronDown size={24} />
          </div>
        </div>
      </header>

      {/* Credibility Stats */}
      <div className="border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatItem value="10M€" label="CA Généré (Foodette)" icon={<TrendingUp size={16} />} />
            <StatItem value="15k+" label="Clients Fidèles" icon={<Briefcase size={16} />} />
            <StatItem value="3" label="Levées de fonds" icon={<Zap size={16} />} />
            <StatItem value="Exit" label="Industriel (Aquarelle)" icon={<Award size={16} />} />
          </div>
        </div>
      </div>

      {/* Method Section */}
      <section id="method" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">La Méthode "Product Builder"</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                L'agence classique est trop lente. Le freelance tech manque souvent de vision business. 
                Je vous apporte le meilleur des deux mondes : une approche <span className="text-indigo-400">hybride</span>.
              </p>
            </div>
            <div className="hidden md:block p-4 glass-card rounded-2xl">
              <div className="flex gap-8 text-sm font-medium text-slate-400">
                <span className="flex items-center gap-2 text-white"><CheckCircle2 size={14} className="text-green-400"/> Business First</span>
                <span className="flex items-center gap-2 text-white"><CheckCircle2 size={14} className="text-green-400"/> Code Robuste</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <MethodCard 
              number="01"
              title="Stratégie"
              desc="On ne code rien sans comprendre le 'Pourquoi'. Analyse du business model, définition des KPIs et coupe franche dans les features inutiles pour le MVP."
              tags={["Lean Canvas", "User Story", "KPIs"]}
            />
            <MethodCard 
              number="02"
              title="Vibe Coding (IA)"
              desc="Utilisation massive d'agents IA pour générer l'UI et le boilerplate en un temps record. Ce qui prenait 2 semaines prend 2 jours."
              tags={["Prototyping", "AI Agents", "Speed"]}
              highlight
            />
            <MethodCard 
              number="03"
              title="Polish & Scale"
              desc="Reprise en main manuelle du code. Architecture React/Node propre, bases de données optimisées et sécurité. Prêt pour la production réelle."
              tags={["Architecture", "Sécurité", "Scale"]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 bg-[#0F1320]">
        <div className="container mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-white mb-4">Dernières Réalisations</h2>
            <div className="w-20 h-1 bg-indigo-600 rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <ProjectCard 
              title="Ricipiz"
              cat="SaaS B2C • FoodTech"
              desc="L'application qui réinvente la planification des repas. Génération de listes de courses intelligentes et suggestions anti-gaspi basées sur l'IA."
              tech={["React", "Node.js", "OpenAI API"]}
              color="from-emerald-500 to-teal-600"
              link="https://www.ricipiz.com/"
            />
            <ProjectCard 
              title="Tennis Race"
              cat="Social App • Sport"
              desc="Plateforme communautaire pour joueurs de tennis. Système de classement dynamique, matchmaking et statistiques détaillées de performance."
              tech={["React Native", "Firebase", "Data Viz"]}
              color="from-orange-500 to-red-600"
              link="https://tennisrace.fr/"
            />
          </div>
        </div>
      </section>

      {/* Experience / Timeline */}
      <section id="about" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="glass-card p-8 md:p-12 rounded-3xl border-t border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Colonne Gauche : Photo & Intro */}
              <div className="lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left">
                
                {/* PHOTO D'OLIVIER (Chargement robuste) */}
                <div className="relative w-48 h-48 mb-8 group">
                  <div className="absolute inset-0 bg-indigo-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-br from-white/20 to-white/5 border border-white/10 overflow-hidden">
                    {/* Utilisation directe du chemin '/image_olivier.png' qui pointe vers le dossier PUBLIC */}
                    <img 
                      src="/image_olivier.png" 
                      alt="Olivier Tangopoulos" 
                      className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
                      onError={(e) => {
                        // Fallback si l'image n'est pas trouvée
                        e.target.src = "https://media.licdn.com/dms/image/v2/D4E03AQGy9q7w02qO5w/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1706627733776?e=1737590400&v=beta&t=GqO6XG3_q4t3a_jTz4m3_L5r8q9w0z_p2e_x4n8b6v4"; 
                      }}
                    />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-indigo-600 text-white p-2 rounded-full border-4 border-[#0B0F19]">
                    <Code2 size={16} />
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">Track Record</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  De la gestion de PME à 10M€ de CA jusqu'au code en production. Un parcours unique qui mêle opérations complexes et innovation digitale.
                </p>
                <div className="hidden lg:block p-6 rounded-2xl bg-indigo-900/10 border border-indigo-500/20 text-left w-full">
                    <h4 className="text-indigo-300 font-bold mb-2 flex items-center gap-2"><Award size={18}/> Distinction</h4>
                    <p className="text-sm text-slate-400">Fondateur de Foodette (Exit 2022) et alumni du Founder Institute.</p>
                </div>
              </div>

              {/* Colonne Droite : Liste Chronologique */}
              <div className="lg:w-2/3 grid gap-6 w-full">
                
                {/* WiRoom & Freelance */}
                <TimelineItem 
                  year="2023 - Aujourd'hui"
                  role="Founder & Product Builder"
                  company="WiRoom & Freelance"
                  desc="Développement intégral (SaaS B2B) et missions commandos."
                  details={[
                    "SaaS collaboratif pour équipes créatives (Agences, Prod).",
                    "Stack moderne : React, Tailwind, Supabase, AI integration.",
                    "Co-fondateur de Jour de Légende (E-commerce)."
                  ]}
                />

                {/* Mission Amirita */}
                <TimelineItem 
                  year="2022 - 2024"
                  role="Consultant Stratégie & Data"
                  company="Amirita (L'Arbre à Café)"
                  desc="Structuration de la donnée client et optimisation e-commerce."
                  details={[
                    "Mise en place de tableaux de bord KPIs & Fidélité.",
                    "Refonte complète de la politique de pricing.",
                    "Amélioration UX du parcours d'achat."
                  ]}
                />

                {/* Foodette - The Big One */}
                <TimelineItem 
                  year="2012 - 2022"
                  role="CEO & Fondateur"
                  company="Foodette"
                  desc="Aventure entrepreneuriale complète : de l'idée à l'Exit."
                  highlight={true} // Mise en avant visuelle
                  details={[
                    "Scaling : De 0 à 10M€ de CA cumulé & 1M+ d'assiettes livrées.",
                    "Finance : 3 levées de fonds (+2M€) pilotées.",
                    "Management : Équipe de 50 personnes (Tech, Logistique, Marketing).",
                    "Exit : Rapprochement industriel réussi avec le groupe Aquarelle."
                  ]}
                />

                {/* Agences */}
                <TimelineItem 
                  year="2008 - 2012"
                  role="Directeur de Clientèle"
                  company="Come&Stay / OMD"
                  desc="Gestion de grands comptes internationaux et stratégies digitales."
                  details={[
                    "Clients majeurs : Sony, Peugeot, Toyota, Clarins.",
                    "Performance : Gestion de portefeuilles à 1.8M€ (+80% de croissance).",
                    "Pilotage de campagnes média pan-européennes."
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-900/10 -z-10"></div>
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Prêt à lancer votre MVP ?</h2>
          <p className="text-lg md:text-xl text-slate-400 mb-12">
            Je prends 2 nouveaux projets pour le prochain trimestre.
            Discutons de votre vision et voyons si je suis le bon partenaire pour la réaliser.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="mailto:oliviertgpls@gmail.com" className="px-10 py-5 bg-white text-indigo-950 font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-xl shadow-indigo-900/20">
              <Mail size={20} />
              Démarrer une discussion
            </a>
            <a href="linkedin.com/in/olivier-tangopoulos-3b55a34" className="px-10 py-5 glass-card hover:bg-white/10 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
      
      <footer className="py-8 border-t border-white/5 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} Olivier Tangopoulos. Designed & Built with Vibe.
      </footer>
    </div>
  );
};

/* ---- Sub Components ---- */

const StatItem = ({ value, label, icon }) => (
  <div className="flex flex-col items-center justify-center group">
    <div className="mb-3 p-3 rounded-full bg-white/5 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
      {icon}
    </div>
    <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</div>
  </div>
);

const MethodCard = ({ number, title, desc, tags, highlight }) => (
  <div className={`group p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-2 ${highlight ? 'bg-gradient-to-b from-indigo-600/20 to-transparent border-indigo-500/30' : 'glass-card border-white/5 hover:border-indigo-500/20'}`}>
    <div className="flex justify-between items-start mb-6">
      <div className={`text-4xl font-bold opacity-20 ${highlight ? 'text-indigo-400' : 'text-slate-500'}`}>{number}</div>
      {highlight && <div className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">Signature</div>}
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors">{title}</h3>
    <p className="text-slate-400 leading-relaxed mb-8">
      {desc}
    </p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {tags.map((tag, i) => (
        <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">
          #{tag}
        </span>
      ))}
    </div>
  </div>
);

const ProjectCard = ({ title, cat, desc, tech, color, link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className="group relative block h-full">
    <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-3xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}></div>
    <div className="relative h-full glass-card p-10 rounded-3xl border border-white/10 overflow-hidden hover:border-white/20 transition-all group-hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className={`text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r ${color} uppercase tracking-wider`}>
            {cat}
          </span>
          <h3 className="text-3xl font-bold text-white mt-2">{title}</h3>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
          <ExternalLink size={18} />
        </div>
      </div>
      <p className="text-slate-400 text-lg mb-8 leading-relaxed">
        {desc}
      </p>
      <div className="flex flex-wrap gap-3">
        {tech.map((t, i) => (
          <span key={i} className="px-4 py-1.5 rounded-full bg-white/5 text-sm text-slate-300 border border-white/5">
            {t}
          </span>
        ))}
      </div>
    </div>
  </a>
);

const TimelineItem = ({ year, role, company, desc, details, highlight }) => (
  <div className={`flex gap-6 p-6 rounded-2xl transition-all border ${highlight ? 'bg-indigo-900/10 border-indigo-500/30' : 'hover:bg-white/5 border-transparent hover:border-white/5'}`}>
    <div className="flex flex-col items-center pt-1 min-w-[12px]">
      <div className={`w-3 h-3 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] ${highlight ? 'bg-white' : 'bg-indigo-500'}`}></div>
      <div className="w-px h-full bg-white/10 mt-3"></div>
    </div>
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-1">
        <h4 className={`text-lg font-bold ${highlight ? 'text-white' : 'text-slate-200'}`}>{role}</h4>
        <span className="hidden sm:block text-slate-600">•</span>
        <span className="text-sm font-bold text-indigo-400">{company}</span>
      </div>
      <div className="text-xs font-mono text-slate-500 mb-3">{year}</div>
      <p className="text-slate-300 text-sm leading-relaxed mb-3 font-medium">{desc}</p>
      
      {/* Affichage des détails s'ils existent */}
      {details && (
        <ul className="space-y-2 mt-3">
          {details.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-500 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

export default Portfolio;