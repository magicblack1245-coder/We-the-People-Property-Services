import { useEffect, useMemo, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Droplets,
  Facebook,
  FileText,
  Home,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Trees,
  Truck,
  Upload,
  X,
} from 'lucide-react';

type IconComponent = typeof ArrowRight;
type Service = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  alt: string;
  icon: IconComponent;
  path: string;
};
type FaqItem = { question: string; answer: string };
type PageKey = 'home' | 'about' | 'services' | 'pressure' | 'junk' | 'gallery' | 'contact' | 'privacy';

const PHONE = '+1 772-315-9306';
const PHONE_HREF = 'tel:+17723159306';
const FACEBOOK = 'https://www.facebook.com/share/1Et1Miib8P/';

const images = {
  hero: 'https://images.pexels.com/photos/15368398/pexels-photo-15368398.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  lawn: 'https://images.pexels.com/photos/589/garden-grass-meadow-green.jpg?auto=compress&cs=tinysrgb&h=900&w=1200',
  estate: 'https://images.pexels.com/photos/12559018/pexels-photo-12559018.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  pressure: 'https://images.pexels.com/photos/14965464/pexels-photo-14965464.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  pressureDetail: 'https://images.pexels.com/photos/4876639/pexels-photo-4876639.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  hauling: 'https://images.pexels.com/photos/26492743/pexels-photo-26492743.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  cleanout: 'https://images.pexels.com/photos/39037921/pexels-photo-39037921.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  trees: 'https://images.pexels.com/photos/34581908/pexels-photo-34581908.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  trim: 'https://images.pexels.com/photos/4920293/pexels-photo-4920293.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
};

const services: Service[] = [
  {
    title: 'Landscaping & Grounds Maintenance',
    eyebrow: '01 / Outdoor care',
    description: 'Keep lawns, beds, and outdoor spaces clean, organized, and ready for everyday life.',
    image: images.lawn,
    alt: 'Maintained green lawn and garden bed in bright Florida sunlight',
    icon: Leaf,
    path: '/services',
  },
  {
    title: 'Pressure Washing',
    eyebrow: '02 / Exterior refresh',
    description: 'Lift away dirt, grime, and buildup from driveways, walks, patios, and exterior surfaces.',
    image: images.pressure,
    alt: 'Worker pressure washing stone stairs outdoors',
    icon: Droplets,
    path: '/pressure-washing',
  },
  {
    title: 'Junk Removal & Hauling',
    eyebrow: '03 / Clear the clutter',
    description: 'Remove unwanted items, household junk, and general materials without the hassle.',
    image: images.hauling,
    alt: 'Hauling truck carrying scrap material on a rural road',
    icon: Truck,
    path: '/junk-removal',
  },
  {
    title: 'Property Cleanouts',
    eyebrow: '04 / Space reset',
    description: 'Clear accumulated belongings and clutter from homes, garages, and other properties.',
    image: images.cleanout,
    alt: 'Workers loading property cleanup materials into a truck',
    icon: Home,
    path: '/junk-removal',
  },
  {
    title: 'Tree & Vegetation Management',
    eyebrow: '05 / Tame the overgrowth',
    description: 'Manage brush, branches, and unwanted growth so your property stays neat and accessible.',
    image: images.trees,
    alt: 'Worker operating a wood chipper for tree branch management',
    icon: Trees,
    path: '/services',
  },
  {
    title: 'Property Cleanups',
    eyebrow: '06 / Final detail',
    description: 'Improve the look of your property by removing debris, materials, and outdoor clutter.',
    image: images.trim,
    alt: 'Worker trimming greenery in a sunny outdoor garden',
    icon: Sparkles,
    path: '/services',
  },
];

const commonFaqs: FaqItem[] = [
  {
    question: 'What areas do you serve?',
    answer: 'We the People Property Services serves communities throughout Florida. Share your location when you call or request a quote so the team can discuss your project.',
  },
  {
    question: 'Do you work with residential and commercial properties?',
    answer: 'Yes. The service offering is designed for both residential and commercial property owners, from outdoor upkeep to cleanouts and exterior surface care.',
  },
  {
    question: 'How do I request an estimate?',
    answer: 'Call 772-315-9306 or use the quote request form. Include the service you need, your Florida location, and a short description of the project.',
  },
];

const pressureFaqs: FaqItem[] = [
  {
    question: 'What surfaces can be pressure washed?',
    answer: 'Common projects include driveways, sidewalks, patios, walkways, and exterior surfaces. The team can discuss your specific material and project before work begins.',
  },
  {
    question: 'Can I combine pressure washing with another service?',
    answer: 'Yes. You can request multiple services in one quote so the team can understand the full scope of your property needs.',
  },
  ...commonFaqs.slice(0, 1),
];

const junkFaqs: FaqItem[] = [
  {
    question: 'What can I request help removing?',
    answer: 'You can ask about household junk, unwanted items, general debris, outdoor materials, and property cleanout needs. Share details so the scope can be reviewed.',
  },
  {
    question: 'Do you handle hazardous materials?',
    answer: 'Hazardous material handling is not represented here. Please mention the materials involved when you call so the team can clarify whether the project is a fit.',
  },
  ...commonFaqs.slice(0, 1),
];

const pageMeta: Record<PageKey, { title: string; description: string }> = {
  home: { title: 'Florida Property Services | We the People', description: 'Reliable landscaping, pressure washing, hauling, cleanouts, vegetation management, and property cleanup across Florida.' },
  about: { title: 'About Us | We the People Property Services', description: 'One team for practical property maintenance and improvement services throughout Florida.' },
  services: { title: 'Landscaping & Property Maintenance Florida', description: 'Landscaping, grounds maintenance, tree and vegetation management, and property cleanup for Florida properties.' },
  pressure: { title: 'Pressure Washing Florida | We the People', description: 'Refresh driveways, sidewalks, patios, walkways, and exterior surfaces with professional pressure washing.' },
  junk: { title: 'Junk Removal & Property Cleanouts Florida', description: 'Clear unwanted household items, debris, and clutter with junk removal, hauling, and property cleanouts.' },
  gallery: { title: 'Property Services Gallery | We the People', description: 'Explore landscaping, exterior cleaning, hauling, and property care photography.' },
  contact: { title: 'Contact | Request a Free Property Services Quote', description: 'Contact We the People Property Services to discuss landscaping, pressure washing, hauling, cleanouts, and more.' },
  privacy: { title: 'Privacy Policy | We the People Property Services', description: 'Privacy information for visitors requesting property services from We the People Property Services.' },
};

function getPage(pathname: string): PageKey {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return 'home';
  if (path === '/about') return 'about';
  if (path === '/services') return 'services';
  if (path === '/pressure-washing') return 'pressure';
  if (path === '/junk-removal') return 'junk';
  if (path === '/gallery') return 'gallery';
  if (path === '/contact') return 'contact';
  if (path === '/privacy') return 'privacy';
  return 'home';
}

function App() {
  const [page, setPage] = useState<PageKey>(() => getPage(window.location.pathname));
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [transitioning, setTransitioning] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setLoading(false), reducedMotion ? 200 : 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPage(getPage(window.location.pathname));
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = pageMeta[page];
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', meta.description);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${window.location.pathname}`;
    let structured = document.querySelector('#business-schema') as HTMLScriptElement | null;
    if (!structured) {
      structured = document.createElement('script');
      structured.id = 'business-schema';
      structured.type = 'application/ld+json';
      document.head.appendChild(structured);
    }
    structured.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'We the People Property Services',
      telephone: PHONE,
      areaServed: 'Florida, United States',
      url: window.location.origin,
      sameAs: [FACEBOOK],
      serviceType: services.map((service) => service.title),
    });
  }, [page]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
      setShowTop(window.scrollY > 520);
      document.documentElement.style.setProperty('--scroll-y', `${window.scrollY * 0.08}px`);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (path: string) => {
    if (path === window.location.pathname) {
      setMenuOpen(false);
      return;
    }
    setTransitioning(true);
    window.setTimeout(() => {
      window.history.pushState({}, '', path);
      setPage(getPage(path));
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.setTimeout(() => setTransitioning(false), 80);
    }, 280);
  };

  const pageContent = useMemo(() => {
    switch (page) {
      case 'about': return <AboutPage onNavigate={navigate} />;
      case 'services': return <ServicesPage onNavigate={navigate} />;
      case 'pressure': return <PressurePage onNavigate={navigate} />;
      case 'junk': return <JunkPage onNavigate={navigate} />;
      case 'gallery': return <GalleryPage onNavigate={navigate} />;
      case 'contact': return <ContactPage />;
      case 'privacy': return <PrivacyPage />;
      default: return <HomePage onNavigate={navigate} />;
    }
  }, [page]);

  return (
    <div className="app-shell" style={{ '--progress': scrollProgress } as CSSProperties}>
      {loading && <PageLoader />}
      <div className={`route-wipe ${transitioning ? 'route-wipe--active' : ''}`} aria-hidden="true"><span /><span /><span /></div>
      <div className="progress-bar" aria-hidden="true" />
      <Header page={page} menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} onNavigate={navigate} />
      <main>{pageContent}</main>
      <Footer onNavigate={navigate} />
      {showTop && <button className="back-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowRight size={17} /></button>}
    </div>
  );
}

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading We the People Property Services">
      <div className="loader-orbit"><span /><span /><span /></div>
      <img src="/brand-logo.png" alt="We the People Property Services" />
      <p>Property care, handled.</p>
    </div>
  );
}

function Header({ page, menuOpen, onToggleMenu, onNavigate }: { page: PageKey; menuOpen: boolean; onToggleMenu: () => void; onNavigate: (path: string) => void }) {
  const links = [
    ['About', '/about'],
    ['Services', '/services'],
    ['Pressure Washing', '/pressure-washing'],
    ['Junk Removal', '/junk-removal'],
    ['Gallery', '/gallery'],
    ['Contact', '/contact'],
  ];
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/'); }} aria-label="We the People Property Services home">
          <img src="/brand-logo.png" alt="We the People Property Services" />
        </a>
        <nav className={`primary-nav ${menuOpen ? 'primary-nav--open' : ''}`} aria-label="Primary navigation">
          <a className={page === 'home' ? 'active' : ''} href="/" onClick={(event) => { event.preventDefault(); onNavigate('/'); }}>Home</a>
          {links.map(([label, path]) => <a className={page === getPage(path) ? 'active' : ''} href={path} key={path} onClick={(event) => { event.preventDefault(); onNavigate(path); }}>{label}</a>)}
          <a className="nav-call" href={PHONE_HREF}><Phone size={15} /> Call now</a>
        </nav>
        <div className="header-actions">
          <a className="header-quote" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Get a free quote <ArrowUpRight size={16} /></a>
          <button className="menu-button" type="button" onClick={onToggleMenu} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

function Footer({ onNavigate }: { onNavigate: (path: string) => void }) {
  const go = (event: MouseEvent<HTMLAnchorElement>, path: string) => { event.preventDefault(); onNavigate(path); };
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand"><img src="/brand-logo.png" alt="We the People Property Services" /><p>Practical property care for Florida homes, businesses, and outdoor spaces.</p><a className="footer-phone" href={PHONE_HREF}><Phone size={16} /> {PHONE}</a></div>
        <div className="footer-column"><p className="footer-label">Explore</p><a href="/about" onClick={(event) => go(event, '/about')}>About us</a><a href="/services" onClick={(event) => go(event, '/services')}>All services</a><a href="/gallery" onClick={(event) => go(event, '/gallery')}>Featured work</a><a href="/contact" onClick={(event) => go(event, '/contact')}>Request a quote</a></div>
        <div className="footer-column"><p className="footer-label">Services</p><a href="/services" onClick={(event) => go(event, '/services')}>Landscaping</a><a href="/pressure-washing" onClick={(event) => go(event, '/pressure-washing')}>Pressure washing</a><a href="/junk-removal" onClick={(event) => go(event, '/junk-removal')}>Junk removal</a><a href="/services" onClick={(event) => go(event, '/services')}>Vegetation management</a></div>
        <div className="footer-column"><p className="footer-label">Service area</p><p>All of Florida<br />Residential &amp; commercial</p><a className="social-link" href={FACEBOOK} target="_blank" rel="noopener noreferrer"><Facebook size={17} /> Facebook</a></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 We the People Property Services. All Rights Reserved.</span><div><a href="/privacy" onClick={(event) => go(event, '/privacy')}>Privacy policy</a><span className="footer-credit"><span>Made By </span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Vizentra Solutions</a></span></div></div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text, image, alt, children }: { eyebrow: string; title: string; text: string; image: string; alt: string; children?: ReactNode }) {
  return <section className="page-intro"><div className="container page-intro-grid"><div className="page-intro-copy"><p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p><h1>{title}</h1><p className="intro-text">{text}</p>{children}</div><div className="page-intro-media"><img src={image} alt={alt} /><div className="media-stamp"><span>WE THE PEOPLE</span><strong>FLORIDA</strong></div></div></div></section>;
}

function SectionHeading({ eyebrow, title, text, align = 'left' }: { eyebrow: string; title: ReactNode; text?: string; align?: 'left' | 'center' }) {
  return <div className={`section-heading section-heading--${align}`}><p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <>
    <section className="hero">
      <div className="hero-background"><img src={images.hero} alt="Beautifully maintained Florida property with palm trees" /><div className="hero-wash" /></div>
      <div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
      <div className="container hero-content"><p className="hero-kicker"><span className="star-mark">✦</span> Serving communities across Florida</p><h1>Built for the<br /><em>spaces you care about.</em></h1><p className="hero-copy">From the first cut to the final cleanup, we keep Florida properties looking clear, cared for, and ready for what comes next.</p><div className="hero-actions"><a className="button button--red" href={PHONE_HREF}><Phone size={17} /> Call {PHONE.replace('+1 ', '')}</a><a className="button button--ghost" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Request a free quote <ArrowUpRight size={17} /></a></div><div className="hero-proof"><div className="proof-line" /><span><ShieldCheck size={16} /> Residential &amp; commercial property care</span></div></div>
      <div className="hero-side-label">WTPPS <span>•</span> FL 2026</div>
    </section>
    <section className="service-intro section-pad"><div className="container"><div className="service-intro-top"><SectionHeading eyebrow="What we do" title={<>One team.<br /><span>Every surface.</span></>} text="A complete range of property services to keep your space looking its best, from lawn to lot line." /><a className="text-link" href="/services" onClick={(event) => { event.preventDefault(); onNavigate('/services'); }}>View all services <ArrowRight size={17} /></a></div><div className="service-grid">{services.map((service) => <ServiceCard key={service.title} service={service} onNavigate={onNavigate} />)}</div></div></section>
    <section className="statement-band"><div className="statement-image" style={{ backgroundImage: `url(${images.estate})` }} /><div className="container statement-content"><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />The standard is simple</p><h2>Show up.<br /><span>Do it right.</span></h2><p>Dependable property care should feel straightforward. Tell us what needs attention, and we’ll help you find the clearest next step.</p><a className="button button--light" href="/about" onClick={(event) => { event.preventDefault(); onNavigate('/about'); }}>Meet the team behind the work <ArrowUpRight size={17} /></a></div></section>
    <section className="featured section-pad"><div className="container"><SectionHeading eyebrow="Recent focus" title="Small details. Big difference." text="Professional property upkeep is about more than the big jobs. It’s the clean edge, the clear path, and the feeling that everything is in its place." align="center" /><div className="featured-grid"><div className="featured-card featured-card--large"><img src={images.pressureDetail} alt="Professional cleaning work on an exterior property surface" /><div><span>Exterior refresh</span><strong>Clean surfaces create a better welcome.</strong></div></div><div className="featured-card"><img src={images.trees} alt="Tree and vegetation management with wood chipper" /><div><span>Vegetation management</span><strong>Make room for the property you want.</strong></div></div><div className="featured-card"><img src={images.hauling} alt="Hauling truck carrying materials" /><div><span>Hauling &amp; removal</span><strong>Clear the clutter. Reclaim the space.</strong></div></div></div><div className="featured-note"><span className="note-line" />Photography shown is representative stock imagery. Actual project photos can be added as your portfolio grows.</div></div></section>
    <section className="process section-pad"><div className="container process-layout"><SectionHeading eyebrow="How it works" title={<>The next step is<br /><span>simple.</span></>} text="A clear conversation is the best place to start." /><div className="process-list"><ProcessStep number="01" icon={MessageCircle} title="Get in touch" text="Call or send a quote request with the basics of what you need." /><ProcessStep number="02" icon={FileText} title="Tell us about your property" text="Share your location, property type, and the areas that need attention." /><ProcessStep number="03" icon={CheckCircle2} title="Discuss your project" text="Connect with the team to talk through scope and next steps." /></div></div></section>
    <FaqSection items={commonFaqs} />
    <CtaBand onNavigate={onNavigate} />
  </>;
}

function ServiceCard({ service, onNavigate }: { service: Service; onNavigate: (path: string) => void }) {
  const Icon = service.icon;
  return <article className="service-card"><div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /><span className="service-icon"><Icon size={19} /></span></div><div className="service-card-body"><p className="card-eyebrow">{service.eyebrow}</p><h3>{service.title}</h3><p>{service.description}</p><a className="card-link" href={service.path} onClick={(event) => { event.preventDefault(); onNavigate(service.path); }}>Learn more <ArrowUpRight size={16} /></a></div></article>;
}

function ProcessStep({ number, icon: Icon, title, text }: { number: string; icon: IconComponent; title: string; text: string }) {
  return <div className="process-step"><div className="step-number">{number}</div><div className="step-icon"><Icon size={20} /></div><div><h3>{title}</h3><p>{text}</p></div></div>;
}

function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <><PageIntro eyebrow="About the company" title="Property care with a little more purpose." text="We the People Property Services brings practical property maintenance and improvement services together for homes, businesses, and outdoor spaces across Florida." image={images.hero} alt="Florida property surrounded by palms and green landscape"><a className="button button--red" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Contact our team <ArrowUpRight size={17} /></a></PageIntro><section className="section-pad about-story"><div className="container story-grid"><div className="story-photo"><img src={images.lawn} alt="Green lawn and maintained garden space" loading="lazy" /><span className="photo-caption">One team. Multiple property solutions.</span></div><div className="story-copy"><p className="eyebrow"><span className="eyebrow-dot" />The idea</p><h2>Good work should make ownership feel <span>lighter.</span></h2><p>Outdoor spaces, exterior surfaces, and the things that collect over time all need attention. We bring those needs into one straightforward conversation so property owners can spend less time coordinating and more time enjoying a space that feels cared for.</p><p>From routine grounds maintenance to a larger cleanout, our services are built around clear communication, practical solutions, and the details people notice when they arrive.</p><div className="story-signals"><div><BadgeCheck size={20} /><strong>Residential &amp; commercial</strong><span>Flexible property applications</span></div><div><MapPin size={20} /><strong>Florida wide</strong><span>Serving communities statewide</span></div></div></div></div></section><section className="values-band"><div className="container values-layout"><div><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />What matters here</p><h2>Clear communication.<br /><span>Visible results.</span></h2></div><div className="value-list"><div><span>01</span><h3>Practical</h3><p>Service recommendations grounded in what your property actually needs.</p></div><div><span>02</span><h3>Dependable</h3><p>A professional experience from the first conversation to the final detail.</p></div><div><span>03</span><h3>Versatile</h3><p>Multiple property solutions under one roof, across Florida.</p></div></div></div></section><FaqSection items={commonFaqs} /><CtaBand onNavigate={onNavigate} /></>;
}

function ServicesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <><PageIntro eyebrow="Landscaping & property maintenance" title="Keep your property clean, green, and well maintained." text="Professional outdoor maintenance and cleanup solutions to help your property feel organized, accessible, and ready for the season ahead." image={images.lawn} alt="Bright green lawn maintained around a garden"><a className="button button--red" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Request a quote <ArrowUpRight size={17} /></a></PageIntro><section className="section-pad service-detail-list"><div className="container"> <DetailRow number="01" title="Landscaping & grounds maintenance" text="Keep lawns and outdoor areas neat, presentable, and easier to enjoy with thoughtful grounds maintenance and landscaping support." image={images.estate} alt="Landscaped residential property with palms" onNavigate={onNavigate} /><DetailRow number="02" title="Tree & vegetation management" text="Address overgrowth, unwanted brush, and outdoor growth to keep your property looking clear and accessible." image={images.trees} alt="Tree branch management using a wood chipper" flip onNavigate={onNavigate} /><DetailRow number="03" title="Property cleanups" text="Remove outdoor debris, accumulated materials, and clutter so the property can feel like itself again." image={images.trim} alt="Outdoor greenery being trimmed" onNavigate={onNavigate} /></div></section><FaqSection items={commonFaqs} /><CtaBand onNavigate={onNavigate} /></>;
}

function DetailRow({ number, title, text, image, alt, flip = false, onNavigate }: { number: string; title: string; text: string; image: string; alt: string; flip?: boolean; onNavigate: (path: string) => void }) {
  return <article className={`detail-row ${flip ? 'detail-row--flip' : ''}`}><div className="detail-image"><img src={image} alt={alt} loading="lazy" /><span>{number}</span></div><div className="detail-copy"><p className="eyebrow"><span className="eyebrow-dot" />{number} / Service detail</p><h2>{title}</h2><p>{text}</p><ul className="check-list"><li><CheckCircle2 size={17} /> Residential and commercial applications</li><li><CheckCircle2 size={17} /> Clear project conversation</li><li><CheckCircle2 size={17} /> Florida-wide service area</li></ul><a className="button button--outline" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Request a quote <ArrowRight size={17} /></a></div></article>;
}

function PressurePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const sections = [['Driveways', 'Make the first impression a cleaner one with a refreshed driveway surface.', images.pressure, 'Clean stone driveway surface after pressure washing'], ['Walkways & sidewalks', 'Clear the everyday paths around your property of visible dirt and buildup.', images.pressureDetail, 'Pressure washing a stone walkway'], ['Patios & outdoor surfaces', 'Give outdoor gathering spaces a cleaner foundation for the next season.', images.estate, 'Outdoor patio area beside a landscaped property'], ['Home exterior surfaces', 'Talk through the exterior surfaces that need attention and the best way to approach them.', images.hero, 'Large Florida home exterior surrounded by palms']];
  return <><PageIntro eyebrow="Pressure washing" title="Refresh your property from the ground up." text="Improve the appearance of driveways, walks, patios, and exterior surfaces by removing accumulated dirt, grime, and buildup." image={images.pressure} alt="Worker pressure washing stone stairs"><a className="button button--red" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Request a quote <ArrowUpRight size={17} /></a></PageIntro><section className="section-pad pressure-services"><div className="container"><SectionHeading eyebrow="A clearer welcome" title="The surfaces people see first." text="A clean exterior can change the feeling of an entire property. Each project starts with a conversation about the surface, the scope, and the result you want." align="center" /><div className="pressure-grid">{sections.map(([title, text, image, alt], index) => <article className="pressure-card" key={title}><img src={image} alt={alt} loading="lazy" /><div><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><a href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Request a quote <ArrowUpRight size={15} /></a></div></article>)}</div></div></section><section className="compare-band"><div className="container compare-layout"><div className="compare-copy"><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />See the difference</p><h2>A better baseline for your property.</h2><p>Professional exterior cleaning is one of the clearest ways to make a space feel cared for. Use the quote request to share which surfaces need a refresh.</p><a className="button button--light" href={PHONE_HREF}>Call {PHONE.replace('+1 ', '')} <Phone size={16} /></a></div><div className="compare-images"><div><img src={images.pressure} alt="Bright, clean exterior steps" loading="lazy" /><span>Surface care</span></div><div><img src={images.estate} alt="Clean outdoor property surroundings" loading="lazy" /><span>Property care</span></div></div></div></section><FaqSection items={pressureFaqs} /><CtaBand onNavigate={onNavigate} /></>;
}

function JunkPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <><PageIntro eyebrow="Junk removal & property cleanouts" title="Clear the clutter. Reclaim your space." text="From unwanted household items to property cleanouts and general hauling, get help clearing the things you no longer need." image={images.hauling} alt="Truck carrying materials along a rural road"><a className="button button--red" href={PHONE_HREF}><Phone size={17} /> Call {PHONE.replace('+1 ', '')}</a></PageIntro><section className="section-pad junk-sections"><div className="container"><DetailRow number="01" title="Junk removal & hauling" text="Clear unwanted items, household junk, general debris, and outdoor materials with a straightforward removal and hauling conversation." image={images.hauling} alt="Hauling truck carrying scrap material" onNavigate={onNavigate} /><DetailRow number="02" title="Property cleanouts" text="Make space again in garages, homes, and other properties by removing accumulated belongings and clutter." image={images.cleanout} alt="Workers loading large bags into a truck" flip onNavigate={onNavigate} /></div></section><section className="quote-strip"><div className="container quote-strip-content"><div><p className="eyebrow"><span className="eyebrow-dot" />Ready to clear your property?</p><h2>Start with a quick conversation.</h2></div><a className="button button--red" href={PHONE_HREF}><Phone size={17} /> Call {PHONE.replace('+1 ', '')}</a></div></section><FaqSection items={junkFaqs} /></>;
}

function GalleryPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const gallery = [images.hero, images.lawn, images.pressureDetail, images.trees, images.hauling, images.cleanout, images.estate, images.trim];
  const alts = ['Maintained Florida property exterior', 'Green lawn and landscaping detail', 'Exterior surface cleaning', 'Vegetation management work', 'Hauling and removal project', 'Property cleanout work', 'Landscaped property surroundings', 'Outdoor trimming and cleanup'];
  return <><PageIntro eyebrow="Featured work" title="The details are the difference." text="A visual look at the kind of property care we help make possible. Photography shown here is representative stock imagery until project photos are supplied." image={images.estate} alt="Landscaped Florida property"><a className="button button--red" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Start your project <ArrowUpRight size={17} /></a></PageIntro><section className="section-pad gallery-section"><div className="container"><div className="gallery-grid">{gallery.map((image, index) => <figure className={`gallery-item gallery-item--${(index % 5) + 1}`} key={image}><img src={image} alt={alts[index]} loading="lazy" /><figcaption><span>0{index + 1}</span>{['Property care', 'Grounds', 'Exterior refresh', 'Vegetation', 'Hauling', 'Cleanouts', 'Landscaping', 'Cleanup'][index]}</figcaption></figure>)}</div><p className="gallery-footnote"><span className="note-line" />Stock imagery is used as a visual placeholder until actual business photography is available.</p></div></section><CtaBand onNavigate={onNavigate} /></>;
}

function ContactPage() {
  return <><PageIntro eyebrow="Get in touch" title="Let’s take care of your property." text="Need landscaping, pressure washing, junk removal, a property cleanout, or vegetation management? Tell us what you have in mind." image={images.hero} alt="Florida property with a clean outdoor setting"><a className="button button--red" href={PHONE_HREF}><Phone size={17} /> Call {PHONE.replace('+1 ', '')}</a></PageIntro><section className="section-pad contact-section"><div className="container contact-layout"><QuoteForm /><aside className="contact-aside"><div className="contact-card contact-card--dark"><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />Contact details</p><h2>Good work starts with a clear brief.</h2><p>Share the basics and the team can follow up to discuss your property and next steps.</p><a href={PHONE_HREF} className="contact-detail"><span className="detail-icon"><Phone size={17} /></span><span><small>Call directly</small><strong>{PHONE}</strong></span></a><a href={FACEBOOK} className="contact-detail" target="_blank" rel="noopener noreferrer"><span className="detail-icon"><Facebook size={17} /></span><span><small>Follow along</small><strong>Facebook business page</strong></span></a><div className="service-area"><MapPin size={18} /><span><strong>Service area</strong>All of Florida, United States</span></div></div><div className="map-card"><div className="map-heading"><MapPin size={17} /><span>Florida service area</span></div><iframe title="Map of Florida service area" src="https://www.google.com/maps?q=Florida&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></aside></div></section><FaqSection items={commonFaqs} /></>;
}

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setError('Please complete the required fields before sending your request.');
      form.reportValidity();
      return;
    }
    setError('');
    setSubmitted(true);
  };
  if (submitted) return <div className="form-success"><div className="success-icon"><CheckCircle2 size={27} /></div><p className="eyebrow"><span className="eyebrow-dot" />Request received</p><h2>Thanks for reaching out.</h2><p>Your project details are ready for review. For the quickest response, call <a href={PHONE_HREF}>{PHONE}</a> directly.</p><button className="button button--outline" type="button" onClick={() => setSubmitted(false)}>Send another request <ArrowRight size={17} /></button></div>;
  return <form className="quote-form" onSubmit={submit}><div className="form-heading"><p className="eyebrow"><span className="eyebrow-dot" />Request a quote</p><h2>Tell us what needs attention.</h2><p>We’ll use this information to understand the project and the best way to connect.</p></div><div className="form-grid"><label><span>Full name</span><input name="name" required placeholder="Your name" /></label><label><span>Phone number</span><input name="phone" type="tel" required placeholder="(772) 315-9306" /></label><label><span>Email address</span><input name="email" type="email" required placeholder="you@example.com" /></label><label><span>Property location / Florida ZIP</span><input name="location" required placeholder="City or ZIP code" /></label><label><span>Service needed</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}<option>Multiple Services</option><option>Other</option></select></label><label><span>Property type</span><select name="propertyType" required defaultValue=""><option value="" disabled>Select property type</option><option>Residential</option><option>Commercial</option><option>Other</option></select></label><label><span>Preferred service date</span><input name="date" type="date" /></label><label className="form-full"><span>Project description</span><textarea name="description" required placeholder="Tell us a little about the property and what you need help with." rows={5} /></label><label className="form-full upload-field"><span>Optional photo upload</span><input name="photo" type="file" accept="image/*" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')} /><span className="upload-box"><Upload size={17} />{fileName || 'Choose an image from your device'} </span></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button--red form-submit" type="submit">Request my free quote <Send size={16} /></button><p className="form-note"><Clock3 size={14} /> No account required. Your information is only used to discuss your project.</p></form>;
}

function FaqSection({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="faq-section section-pad"><div className="container faq-layout"><SectionHeading eyebrow="Questions, answered" title={<>The useful stuff,<br /><span>up front.</span></>} text="A few common questions before you get started." /><div className="faq-list">{items.map((item, index) => <div className={`faq-item ${open === index ? 'faq-item--open' : ''}`} key={item.question}><button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span>{open === index ? <ChevronDown size={17} /> : <Plus size={17} />}</button>{open === index && <div className="faq-answer"><p>{item.answer}</p></div>}</div>)}</div></div></section>;
}

function CtaBand({ onNavigate }: { onNavigate: (path: string) => void }) {
  return <section className="cta-band"><div className="container cta-content"><div><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />The next step</p><h2>Your property deserves<br /><span>professional care.</span></h2></div><div className="cta-actions"><a className="button button--light" href={PHONE_HREF}><Phone size={16} /> Call {PHONE.replace('+1 ', '')}</a><a className="button button--red" href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('/contact'); }}>Request a quote <ArrowUpRight size={17} /></a></div></div></section>;
}

function PrivacyPage() {
  return <section className="legal-page section-pad"><div className="container legal-copy"><p className="eyebrow"><span className="eyebrow-dot" />Legal</p><h1>Privacy policy</h1><p className="legal-lead">We the People Property Services respects your privacy and keeps quote conversations focused on your property needs.</p><h2>Information you choose to share</h2><p>When you use the quote request form, you may share your name, phone number, email address, property location, service details, and optional project photos. This information is used to understand your request and respond about the services you asked about.</p><h2>How information is used</h2><p>Information is used only for service-related communication and project discussion. We do not sell your information or use it for unrelated marketing.</p><h2>Questions</h2><p>For questions about this policy or the information you submitted, call <a href={PHONE_HREF}>{PHONE}</a>.</p><p className="legal-updated">Last updated: December 31, 2026</p></div></section>;
}

export default App;
