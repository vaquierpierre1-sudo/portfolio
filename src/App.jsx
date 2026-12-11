import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  Bot,
  Calendar,
  ChevronDown,
  ChevronUp,
  Cpu,
  Globe,
  Linkedin,
  Menu,
  Shield,
  User,
  Workflow,
  X,
} from "lucide-react";

// The mark is Pierre's own hexagon, kept exactly as drawn in the original site:
// gradient stroke blue→red, three white spokes, white centre dot.
const Logo = ({ className = "w-8 h-8", darkMode = true }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="gradFrenchLogo" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563EB" stopOpacity="1" />
        <stop offset="60%" stopColor="#3B82F6" stopOpacity="1" />
        <stop offset="100%" stopColor="#EF4444" stopOpacity="1" />
      </linearGradient>
    </defs>
    <path
      d="M50 20L76 35V65L50 80L24 65V35L50 20Z"
      stroke="url(#gradFrenchLogo)"
      strokeWidth="8"
      strokeLinejoin="round"
    />
    <path d="M50 35V65" stroke={darkMode ? "white" : "#1E293B"} strokeWidth="5"
      strokeLinecap="round" strokeOpacity={darkMode ? "0.9" : "0.8"} />
    <path d="M36 43L64 57" stroke={darkMode ? "white" : "#1E293B"} strokeWidth="5"
      strokeLinecap="round" strokeOpacity={darkMode ? "0.9" : "0.8"} />
    <path d="M64 43L36 57" stroke={darkMode ? "white" : "#1E293B"} strokeWidth="5"
      strokeLinecap="round" strokeOpacity={darkMode ? "0.9" : "0.8"} />
    <circle cx="50" cy="50" r="3" fill={darkMode ? "white" : "#1E293B"} />
  </svg>
);

const BRAND = "Pierre Vaquier";

const LegalLayout = ({ title, children, onBack, lang }) => (
  <div className="min-h-screen bg-slate-900 pt-32 pb-20 px-4">
    <div className="container mx-auto max-w-3xl bg-slate-800/50 border border-white/10 rounded-3xl p-8 md:p-12">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors mb-8 group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        {lang === "fr" ? "Retour à l'accueil" : "Back to Home"}
      </button>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 border-b border-white/10 pb-6">
        {title}
      </h1>
      <div className="prose prose-invert max-w-none text-slate-300 space-y-6">
        {children}
      </div>
    </div>
  </div>
);

const TOSContent = ({ lang }) => {
  if (lang === "fr") {
    return (
      <>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. Objet</h2>
          <p>
            Les présentes conditions encadrent les prestations d'automatisation et
            d'intégration d'IA réalisées par Pierre Vaquier, entrepreneur individuel,
            pour ses clients professionnels. Elles s'appliquent sauf conditions
            particulières signées entre les parties.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">2. Description des prestations</h2>
          <p>
            Audit de processus, automatisation de flux de travail, intégration
            d'agents conversationnels et d'assistants documentaires, connexion
            d'outils par API. Le périmètre exact est décrit dans le devis accepté.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">3. Responsabilités du client</h2>
          <p>
            Le client fournit les informations et accès nécessaires à la prestation,
            et garantit la conformité légale des données qu'il confie pour traitement.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">4. Propriété intellectuelle</h2>
          <p>
            Sauf accord écrit contraire, les livrables spécifiques créés pour le
            client deviennent sa propriété après paiement intégral. Les méthodes et
            composants génériques restent la propriété du prestataire.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">5. Limitation de responsabilité</h2>
          <p>
            Le prestataire ne peut être tenu responsable des interruptions de service
            des fournisseurs tiers (modèles d'IA, hébergeurs, plateformes) ni des
            pertes indirectes liées à l'usage des automatisations livrées.
          </p>
        </section>
      </>
    );
  }
  return (
    <>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">1. Purpose</h2>
        <p>
          These terms govern automation and AI integration services provided by
          Pierre Vaquier, sole trader, to professional clients, unless specific
          terms are signed between the parties.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">2. Description of services</h2>
        <p>
          Process auditing, workflow automation, conversational agents and
          document assistants, API integrations. The exact scope is the accepted
          quote.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">3. Client responsibilities</h2>
        <p>
          The client provides the information and access needed for the service and
          is responsible for the legal compliance of the data entrusted to us.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">4. Intellectual property</h2>
        <p>
          Unless agreed otherwise in writing, specific deliverables become the
          client's property after full payment. Generic methods and components
          remain the provider's property.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">5. Limitation of liability</h2>
        <p>
          The provider cannot be held responsible for third-party service
          interruptions (AI models, hosting, platforms) or indirect losses related
          to the delivered automations.
        </p>
      </section>
    </>
  );
};

const PrivacyContent = ({ lang }) => {
  if (lang === "fr") {
    return (
      <>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">Données collectées</h2>
          <p>
            Ce site ne pose aucun cookie de mesure d'audience et n'utilise aucun
            outil de suivi publicitaire. Seuls les échanges par email sont
            conservés, le temps nécessaire à la relation commerciale.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">Traitements réalisés pour les clients</h2>
          <p>
            Les données confiées dans le cadre d'une prestation ne servent qu'à
            cette prestation. Elles ne sont jamais utilisées pour entraîner un
            modèle d'IA. Le périmètre, la durée et le lieu d'hébergement sont
            écrits dans le devis.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white mb-3">Vos droits</h2>
          <p>
            Vous pouvez demander l'accès, la rectification ou la suppression de vos
            données en écrivant à vaquier.pierre@outlook.com. Une réponse est
            apportée sous 30 jours.
          </p>
        </section>
      </>
    );
  }
  return (
    <>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">Data collected</h2>
        <p>
          This site sets no analytics cookies and uses no advertising trackers.
          Only email exchanges are kept, for as long as the business relationship
          requires.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">Processing for clients</h2>
        <p>
          Data entrusted as part of a service is used only for that service and is
          never used to train an AI model. Scope, retention and hosting location are
          stated in the quote.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white mb-3">Your rights</h2>
        <p>
          You may request access, correction or deletion of your data by writing to
          vaquier.pierre@outlook.com. We reply within 30 days.
        </p>
      </section>
    </>
  );
};

// All copy lives here so the layout stays a layout. French is the primary
// market and the default; the toggle is kept because the original site had one
// and French browsers were detected automatically.
const translations = {
  en: {
    bookingUrl:
      "mailto:vaquier.pierre@outlook.com?subject=Automation%20project",
    nav: { services: "Services", qa: "Q&A", work: "Work", bookCall: "Book a Call" },
    hero: {
      badge: "Automation & AI agents",
      titleLine1: "Save hours every week",
      titleLine2: "with agents that do the work",
      subtitle:
        "I automate the workflows that eat time in small companies: incoming requests, documents to find, files to track. You describe the process, I tell you what can be automated — and at what price.",
      ctaPrimary: "Discuss your project",
    },
    services: {
      title: "What I automate",
      subtitle:
        "Six areas I have already built and shipped. If your need is not here, there is a good chance I will tell you so.",
      items: [
        {
          title: "Assistants over your documents",
          desc: "An assistant that answers from your procedures, contracts and minutes, citing the file and the page. Your team stops digging.",
        },
        {
          title: "Workflow automation",
          desc: "A request comes in, an answer goes out, the CRM updates: capture, enrichment, routing, follow-up. Manual sorting disappears.",
        },
        {
          title: "Browser agents",
          desc: "An agent that logs in, fills forms, checks — and stops dead at anything irreversible. The rule lives in code, not in a prompt.",
        },
        {
          title: "Prospecting & public data",
          desc: "Your prospects built from an official registry: identity, headcount, phone, website, and the signal that says who needs you now.",
        },
        {
          title: "Dashboards & reporting",
          desc: "Consolidation, margins, monthly tracking — and the ability to ask the question in plain French on data that is already clean.",
        },
        {
          title: "Integrations & APIs",
          desc: "Connecting two tools that do not talk to each other. That is where the lost hours hide in most small companies.",
        },
      ],
    },
    proof: {
      title: "Three systems running",
      subtitle:
        "Not mockups: working tools, shown screen-sharing during the call.",
      items: [
        {
          title: "Paul — an assistant that runs around the clock",
          desc: "Remembers conversations, searches personal documents, and wakes up on a schedule without being called. Live since November 2026.",
        },
        {
          title: "Mini-Agent — an agent that knows when to stop",
          desc: "Drives a real Chrome, fills the forms, takes a screenshot, then refuses any control that would submit. Used on real applications: nothing left without approval.",
        },
        {
          title: "Prospecting — clients found in an official registry",
          desc: "514 companies documented, 361 with a website, 14 hiring right now. API costs are counted and displayed.",
        },
      ],
    },
    faq: {
      title: "Questions & Answers",
      items: [
        {
          q: "How much does it cost?",
          a: "A paid diagnostic of 2 to 4 days at €900–1,800 — deducted from the fixed price if we continue — then delivery at €3,500–10,000 depending on scope, and maintenance at €400–800 per month. The quote comes after looking at your data, never before.",
        },
        {
          q: "Do I need technical skills?",
          a: "No. The system has to be usable by the person doing the job today. If training is needed, it is in scope and it is short.",
        },
        {
          q: "Is my data safe?",
          a: "Processing can run on your machine or your server. A system reading internal documents needs a frame: per-user rights, access logs, and no data sent to a model unless it is written plainly in the quote.",
        },
        {
          q: "What if AI is useless for me?",
          a: "That is a frequent answer, and I give it. If classic automation is enough, it is cheaper and I say so. If your volume does not justify a project, I say that before invoicing a diagnostic.",
        },
      ],
    },
    cta: {
      title: "Let's discuss your project",
      text: "Tell me about the process that costs you the most time. I answer on feasibility, the order of magnitude of the price, and what should be measured before starting.",
      button: "Book a free consultation",
      name: "Pierre Vaquier",
      role: "Automation · AI agents",
    },
    footer: {
      rights: "© 2026 Pierre Vaquier. All rights reserved.",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
    },
  },
  fr: {
    bookingUrl:
      "mailto:vaquier.pierre@outlook.com?subject=Projet%20d%27automatisation",
    nav: { services: "Services", qa: "Q&R", work: "Réalisations", bookCall: "Réserver un appel" },
    hero: {
      badge: "Automatisation & agents IA",
      titleLine1: "Gagnez des heures chaque semaine",
      titleLine2: "avec des agents qui font le travail",
      subtitle:
        "J'automatise les flux qui coûtent du temps dans les PME : demandes entrantes, documents à retrouver, dossiers à suivre. Vous me décrivez le processus, je vous dis ce qui peut être automatisé — et à quel prix.",
      ctaPrimary: "Discuter de mon projet",
    },
    services: {
      title: "Ce que j'automatise",
      subtitle:
        "Six terrains où j'ai déjà construit et livré. Si votre besoin n'y est pas, il y a de bonnes chances que je vous le dise.",
      items: [
        {
          title: "Assistants sur vos documents",
          desc: "Un assistant qui répond sur vos procédures, contrats et comptes rendus, en citant le fichier et la page. Vos équipes arrêtent de fouiller.",
        },
        {
          title: "Automatisation de flux",
          desc: "Une demande entre, une réponse sort, le CRM se met à jour : capture, enrichissement, routage, relance. Le tri manuel disparaît.",
        },
        {
          title: "Agents qui pilotent un navigateur",
          desc: "Un agent qui se connecte, remplit, vérifie — et s'arrête net devant toute action irréversible. La règle est dans le code, pas dans le prompt.",
        },
        {
          title: "Prospection & données publiques",
          desc: "Vos prospects croisés depuis un registre officiel : identité, effectif, téléphone, site, et le signal qui dit qui a besoin de vous maintenant.",
        },
        {
          title: "Tableaux de bord & reporting",
          desc: "Consolidation, marges, suivi mensuel — et la possibilité de poser la question en français sur des données déjà propres.",
        },
        {
          title: "Intégrations & API",
          desc: "Brancher deux outils qui ne se parlent pas. C'est là que se cachent les heures perdues dans la plupart des PME.",
        },
      ],
    },
    proof: {
      title: "Trois systèmes qui tournent",
      subtitle:
        "Pas des maquettes : des outils en service, montrables en écran partagé pendant l'appel.",
      items: [
        {
          title: "Paul — un assistant qui tourne en continu",
          desc: "Mémoire des conversations, recherche dans les documents personnels, planificateur qui le fait parler le matin sans qu'on l'appelle. En service depuis novembre 2026.",
        },
        {
          title: "Mini-Agent — un agent qui sait s'arrêter",
          desc: "Pilote un vrai Chrome, remplit les formulaires, prend une capture, puis refuse tout contrôle qui enverrait l'action. Utilisé sur des candidatures réelles : rien n'est parti sans validation.",
        },
        {
          title: "Prospection — des clients trouvés dans un registre officiel",
          desc: "514 entreprises documentées, 361 avec leur site, 14 qui recrutent en ce moment. Le coût des appels API est compté et affiché.",
        },
      ],
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        {
          q: "Combien ça coûte ?",
          a: "Un diagnostic payant de 2 à 4 jours entre 900 et 1 800 € — déduit du forfait si on continue — puis une mise en production de 3 500 à 10 000 € selon le périmètre, et une maintenance de 400 à 800 € par mois. Le devis part après avoir regardé vos données, jamais avant.",
        },
        {
          q: "Faut-il des compétences techniques chez nous ?",
          a: "Non. Le système doit être utilisable par la personne qui fait le travail aujourd'hui. Si une formation est nécessaire, elle est dans le périmètre et elle est courte.",
        },
        {
          q: "Mes données sont-elles en sécurité ?",
          a: "Les traitements peuvent tourner sur votre machine ou sur votre serveur. Un système qui lit des documents internes doit être encadré : droits par utilisateur, journal des accès, et aucune donnée envoyée à un modèle sans que ce soit écrit noir sur blanc dans le devis.",
        },
        {
          q: "Et si l'IA ne sert à rien chez moi ?",
          a: "C'est une réponse fréquente, et je la donne. Si une automatisation classique suffit, elle coûte moins cher et je le dis. Si votre volume ne justifie pas un projet, je vous le dis avant de facturer un diagnostic.",
        },
      ],
    },
    cta: {
      title: "Parlons de votre projet",
      text: "Décrivez-moi le processus qui vous coûte le plus de temps. Je vous réponds sur la faisabilité, l'ordre de grandeur du prix, et ce qu'il faudrait mesurer avant de commencer.",
      button: "Réserver une consultation gratuite",
      name: "Pierre Vaquier",
      role: "Automatisation · agents IA",
    },
    footer: {
      rights: "© 2026 Pierre Vaquier. Tous droits réservés.",
      terms: "Conditions Générales",
      privacy: "Politique de Confidentialité",
    },
  },
};

const FAQItem = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-800 last:border-0">
      <button
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium text-slate-100 group-hover:text-blue-400 transition-colors">
          {q}
        </span>
        {isOpen ? <ChevronUp className="text-blue-400" /> : <ChevronDown className="text-slate-500" />}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-slate-400 leading-relaxed">{a}</p>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("fr");
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "fr" : "en"));
  };

  const navLinks = [
    { name: t.nav.services, href: "#services" },
    { name: t.nav.work, href: "#work" },
    { name: t.nav.qa, href: "#faq" },
  ];

  const handleBooking = () => {
    window.location.href = t.bookingUrl;
  };

  const renderView = () => {
    switch (view) {
      case "tos":
        return (
          <LegalLayout title={t.footer.terms} onBack={() => setView("home")} lang={lang}>
            <TOSContent lang={lang} />
          </LegalLayout>
        );
      case "privacy":
        return (
          <LegalLayout title={t.footer.privacy} onBack={() => setView("home")} lang={lang}>
            <PrivacyContent lang={lang} />
          </LegalLayout>
        );
      default:
        return (
          <>
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
              <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
              <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

              <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-white/5 border border-white/10 text-blue-300 text-xs font-semibold uppercase tracking-wide">
                  <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                  {t.hero.badge}
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-8 leading-tight">
                  {t.hero.titleLine1} <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-400 to-red-500">
                    {t.hero.titleLine2}
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                  {t.hero.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={handleBooking}
                    className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-blue-600 rounded-full hover:bg-blue-500 transition-all hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-1 flex items-center justify-center gap-2"
                  >
                    <Calendar size={18} />
                    {t.hero.ctaPrimary}
                  </button>
                </div>
              </div>
            </section>

            <section id="services" className="py-20 bg-slate-800/30">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {t.services.title}
                  </h2>
                  <p className="text-lg text-slate-400">{t.services.subtitle}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {t.services.items.map((feature, idx) => (
                    <div
                      key={idx}
                      className="group p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600/30 transition-all duration-300">
                        {idx === 0 && <Bot className="w-6 h-6 text-blue-400" />}
                        {idx === 1 && <Workflow className="w-6 h-6 text-blue-400" />}
                        {idx === 2 && <Globe className="w-6 h-6 text-blue-400" />}
                        {idx === 3 && <BarChart3 className="w-6 h-6 text-blue-400" />}
                        {idx === 4 && <Shield className="w-6 h-6 text-blue-400" />}
                        {idx === 5 && <Cpu className="w-6 h-6 text-blue-400" />}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="work" className="py-20 bg-slate-900">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {t.proof.title}
                  </h2>
                  <p className="text-lg text-slate-400">{t.proof.subtitle}</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {t.proof.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6 text-blue-400 font-bold text-lg group-hover:scale-110 group-hover:bg-blue-600/30 transition-all duration-300">
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                      <p className="text-slate-400 leading-relaxed text-[15px]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="faq" className="py-20 bg-slate-800/30">
              <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {t.faq.title}
                  </h2>
                </div>
                <div className="space-y-2">
                  {t.faq.items.map((item, idx) => (
                    <FAQItem key={idx} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            </section>

            <section className="py-20 bg-slate-900">
              <div className="container mx-auto px-4 md:px-6">
                <div className="bg-slate-800/50 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
                  <div className="flex-1 text-center md:text-left relative z-10">
                    <h2 className="text-3xl font-bold text-white mb-6">{t.cta.title}</h2>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">{t.cta.text}</p>
                    <button
                      onClick={handleBooking}
                      className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    >
                      <Calendar size={18} />
                      {t.cta.button}
                    </button>
                  </div>
                  <div className="w-full md:w-auto flex flex-col items-center relative z-10">
                    <div className="w-40 h-40 rounded-full border-4 border-slate-800 shadow-2xl overflow-hidden mb-6 bg-slate-800 ring-4 ring-white/5 flex items-center justify-center relative">
                      <img
                        src={`${import.meta.env.BASE_URL}profile.jpg`}
                        alt={t.cta.name}
                        className="w-full h-full object-cover relative z-10"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const fallback = e.currentTarget.parentElement.querySelector(".fallback-icon");
                          if (fallback) fallback.classList.remove("hidden");
                        }}
                      />
                      <div className="fallback-icon absolute inset-0 flex items-center justify-center hidden">
                        <User size={64} className="text-slate-600" />
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-white text-lg">{t.cta.name}</h3>
                      <p className="text-slate-500 text-sm mb-4">{t.cta.role}</p>
                      <a
                        href="https://www.linkedin.com/in/pierre-vaquier1/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center text-white hover:text-white transition-all p-3 bg-white/5 hover:bg-blue-600 rounded-full border border-white/10"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={24} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 selection:bg-blue-500/30 selection:text-white">
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled || view !== "home"
            ? "bg-slate-900/95 backdrop-blur-md shadow-lg py-4 border-b border-white/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView("home")}>
            <Logo className="w-10 h-10" darkMode={true} />
            <span className="text-xl font-bold tracking-tight text-white">{BRAND}</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {view === "home" &&
              navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            <button
              onClick={toggleLanguage}
              className="text-sm font-semibold text-slate-400 hover:text-white transition-colors px-2 py-1 rounded border border-transparent hover:border-white/10"
            >
              {lang === "en" ? "🇫🇷 FR" : "🇬🇧 EN"}
            </button>
            <button
              onClick={handleBooking}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-500 transition-all hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <Calendar size={16} />
              {t.nav.bookCall}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLanguage} className="text-sm font-semibold text-slate-400 hover:text-white">
              {lang === "en" ? "FR" : "EN"}
            </button>
            <button className="text-slate-400 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-white/10 shadow-xl py-4 px-4 flex flex-col gap-4">
            {view === "home" &&
              navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-slate-400 hover:text-white py-2 border-b border-white/5 last:border-0"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            <button
              onClick={() => {
                handleBooking();
                setIsMenuOpen(false);
              }}
              className="w-full py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 flex items-center justify-center gap-2"
            >
              <Calendar size={16} />
              {t.nav.bookCall}
            </button>
          </div>
        )}
      </nav>

      {renderView()}

      <footer className="bg-slate-900 border-t border-white/5 py-12">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView("home")}>
            <Logo className="w-7 h-7" darkMode={true} />
            <span className="font-bold text-white">{BRAND}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <button onClick={() => setView("tos")} className="hover:text-white transition-colors">
              {t.footer.terms}
            </button>
            <button onClick={() => setView("privacy")} className="hover:text-white transition-colors">
              {t.footer.privacy}
            </button>
          </div>
          <p className="text-sm text-slate-500">{t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
}
