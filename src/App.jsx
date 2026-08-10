import { useEffect, useMemo, useState } from "react";

const projects = [
  {
    slug: "river-house",
    chapter: "01",
    name: "River House",
    location: "Cotswolds",
    year: "2026",
    type: "Private",
    category: "Private",
    scope: "Interior architecture & furnishing",
    services: "Concept, space planning, joinery, materials, styling",
    image: "/images/river-house.jpg",
    alt: "Concept image of a warm country residence living room with steel windows",
    brief: "A private residence shaped around long views, quiet rituals and the changing light of the landscape.",
    challenge: "The plan needed intimacy without losing the generosity of its long garden elevation.",
    response: "A sequence of timber-lined thresholds creates distinct rooms while preserving a continuous view. Travertine, tobacco leather and brushed metal add depth without visual noise.",
    outcome: "A measured home that moves naturally from sociable daytime rooms to more enveloping evening spaces.",
  },
  {
    slug: "the-red-room",
    chapter: "02",
    name: "The Red Room",
    location: "London",
    year: "2026",
    type: "Hospitality",
    category: "Hospitality",
    scope: "Restaurant interior concept",
    services: "Narrative, layout, lighting, materials",
    image: "/images/hero-salon.jpg",
    alt: "Concept image of an intimate restaurant with burgundy curtains and curved banquettes",
    brief: "An evening restaurant concept organised as a sequence of intimate, theatrical rooms.",
    challenge: "Create energy and privacy within a deep urban floorplate while keeping service routes effortless.",
    response: "Curved banquettes, layered curtains and low pools of light choreograph arrival, dining and late-evening conversation.",
    outcome: "A hospitality setting with a strong memory of place and a flexible service rhythm.",
  },
  {
    slug: "atelier-seven",
    chapter: "03",
    name: "Atelier Seven",
    location: "Manchester",
    year: "2026",
    type: "Retail",
    category: "Retail",
    scope: "Retail interior concept",
    services: "Customer journey, display, materials, lighting",
    image: "/images/atelier-store.jpg",
    alt: "Concept image of a sculptural burnt-sienna fashion atelier interior",
    brief: "A tactile retail environment designed to slow the pace and foreground making.",
    challenge: "Balance the practical density of display with the calm of a private appointment space.",
    response: "Sculptural plaster walls frame edited product moments while blackened-metal rails keep the architecture visually quiet.",
    outcome: "A flexible store concept that feels curated, human and unmistakably physical.",
  },
  {
    slug: "north-bank-office",
    chapter: "04",
    name: "North Bank Office",
    location: "Bristol",
    year: "2026",
    type: "Workplace",
    category: "Commercial",
    scope: "Workplace concept",
    services: "Strategy, planning, finishes, furniture",
    image: "/images/workplace-library.jpg",
    alt: "Concept image of a warm, library-like workplace lounge",
    brief: "A workplace concept with the atmosphere of a reading room and the adaptability of a studio.",
    challenge: "Support focused work, informal meetings and client hosting without default office language.",
    response: "A shared library spine, framed internal views and varied seating create intuitive zones with minimal signage.",
    outcome: "A composed working environment that supports concentration and generous hospitality.",
  },
  {
    slug: "courtyard-suite",
    chapter: "05",
    name: "Courtyard Suite",
    location: "Bath",
    year: "2026",
    type: "Private",
    category: "Private",
    scope: "Private suite concept",
    services: "Interior architecture, lighting, bespoke joinery",
    image: "/images/courtyard-suite.jpg",
    alt: "Concept image of a serene travertine and oak private suite",
    brief: "A private suite conceived as a sequence of quiet, material-led rooms around a small courtyard.",
    challenge: "Bring natural light into a narrow plan while protecting a sense of retreat.",
    response: "Pocket doors, pale oak joinery and a travertine datum allow spaces to expand and contract throughout the day.",
    outcome: "A calm, adaptable interior with a clear relationship to sky, garden and material.",
  },
];

const filters = ["All", "Commercial", "Private", "Hospitality", "Retail"];

function useRoute() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const navigate = (next) => {
    if (next === window.location.pathname) return;
    window.history.pushState({}, "", next);
    setPath(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return [path, navigate];
}

function useReveal(path) {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [path]);
}

function Link({ to, navigate, className = "", children, onClick }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

function Header({ path, navigate }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["/projects", "Projects"],
    ["/studio", "Studio"],
    ["/services", "Services"],
    ["/contact", "Start a project"],
  ];
  const close = () => setOpen(false);
  return (
    <header className={`site-header ${open ? "menu-open" : ""}`}>
      <Link to="/" navigate={navigate} className="wordmark" onClick={close}>
        <span>[Studio Name]</span>
        <small>Interior Architecture</small>
      </Link>
      <button className="menu-toggle" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav aria-label="Primary navigation">
        {links.map(([to, label]) => (
          <Link key={to} to={to} navigate={navigate} onClick={close} className={path.startsWith(to) ? "active" : ""}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div>
        <p className="kicker">Commercial & private interiors</p>
        <p className="footer-title">Spaces with a point of view.</p>
      </div>
      <div className="footer-links">
        <Link to="/projects" navigate={navigate}>Projects</Link>
        <Link to="/studio" navigate={navigate}>Studio</Link>
        <Link to="/contact" navigate={navigate}>Enquire</Link>
      </div>
      <div className="footer-meta">
        <span>Concept website · 2026</span>
        <span>All project content is replaceable</span>
      </div>
    </footer>
  );
}

function Hero({ navigate }) {
  return (
    <section className="hero dark-section" aria-labelledby="hero-title">
      <img src="/images/hero-salon.jpg" alt="Concept restaurant interior with deep curtains and warm, low lighting" />
      <div className="hero-curtain left" aria-hidden="true" />
      <div className="hero-curtain right" aria-hidden="true" />
      <div className="hero-topline"><span>Commercial</span><span>Private</span><span>United Kingdom</span></div>
      <div className="hero-copy">
        <p className="kicker light">Interiors with narrative and depth</p>
        <div className="title-mask"><h1 id="hero-title">Rooms made<br />to be remembered.</h1></div>
        <div className="hero-bottom">
          <p>Interior architecture and design for hospitality, retail, workplace and private homes.</p>
          <Link to="/projects" navigate={navigate} className="text-link light">Explore selected work</Link>
        </div>
      </div>
      <span className="scroll-note">Scroll to enter</span>
    </section>
  );
}

function ProjectChapter({ project, reverse, navigate }) {
  return (
    <article className={`project-chapter ${reverse ? "reverse" : ""}`} data-reveal>
      <div className="chapter-copy">
        <span className="chapter-no">Chapter {project.chapter}</span>
        <h3>{project.name}</h3>
        <p>{project.brief}</p>
        <dl>
          <div><dt>Location</dt><dd>{project.location}</dd></div>
          <div><dt>Type</dt><dd>{project.type}</dd></div>
        </dl>
        <Link to={`/projects/${project.slug}`} navigate={navigate} className="text-link">View project</Link>
      </div>
      <Link to={`/projects/${project.slug}`} navigate={navigate} className="chapter-image" aria-label={`View ${project.name}`}>
        <img src={project.image} alt={project.alt} loading="lazy" />
      </Link>
    </article>
  );
}

function Home({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <section className="manifesto ivory-section" data-reveal>
        <p className="kicker">Our point of view</p>
        <h2>We shape atmosphere before decoration—beginning with movement, light and the life a room must hold.</h2>
        <p className="manifesto-note">[Studio Name] is a concept interior-design practice for commercial spaces and private residences. Every commission begins with a clear narrative and ends in material detail.</p>
      </section>
      <section className="selected-work espresso-section" aria-labelledby="selected-heading">
        <div className="section-heading" data-reveal>
          <p className="kicker light">Selected projects · Concept content</p>
          <h2 id="selected-heading">A sequence of<br />distinct interiors.</h2>
        </div>
        {projects.slice(0, 3).map((project, index) => (
          <ProjectChapter key={project.slug} project={project} reverse={index % 2 === 1} navigate={navigate} />
        ))}
      </section>
      <section className="capabilities ivory-section" data-reveal>
        <div className="section-label"><span>Two scales</span><span>One approach</span></div>
        <div className="capability-grid">
          <article><span className="large-index">C</span><h3>Commercial</h3><p>Hospitality, retail and workplace interiors with a clear customer journey and a compelling sense of place.</p></article>
          <article><span className="large-index">P</span><h3>Private</h3><p>Residences shaped around daily rituals, lasting materials and the particular character of their setting.</p></article>
        </div>
      </section>
      <section className="philosophy-grid dark-section" data-reveal>
        <img src="/images/material-study.jpg" alt="Concept material study in travertine, timber and dark metal" loading="lazy" />
        <div><p className="kicker light">Studio philosophy</p><h2>Character lives in contrast.</h2><p>Old and new. Rough and refined. A bright threshold followed by a room held in shadow. We use contrast to give each project rhythm, clarity and emotional depth.</p><Link to="/studio" navigate={navigate} className="text-link light">Inside the studio</Link></div>
      </section>
      <section className="services-preview sienna-section" data-reveal>
        <div><p className="kicker light">From first conversation to final placement</p><h2>A complete design journey.</h2></div>
        <ol>{["Discovery & direction", "Concept & spatial planning", "Design development", "Materials & detailing", "Execution & handover"].map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ol>
        <Link to="/services" navigate={navigate} className="text-link light">View services and process</Link>
      </section>
      <CallToAction navigate={navigate} />
    </>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return <section className="page-intro ivory-section"><p className="kicker">{eyebrow}</p><h1>{title}</h1><p>{text}</p></section>;
}

function ProjectsPage({ navigate }) {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => projects.filter((p) => filter === "All" || p.category === filter || p.type === filter), [filter]);
  return (
    <>
      <PageIntro eyebrow="Project index · Concept content" title="Stories made spatial." text="An editorial index of commercial and private interiors. Project names and details are working content, ready to be replaced after discovery." />
      <section className="project-index ivory-section">
        <div className="filters" role="toolbar" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)} type="button">{item}</button>)}
        </div>
        <p className="result-count" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
        <div className="index-grid">
          {visible.map((project, index) => (
            <article className={`index-project format-${(index % 3) + 1}`} key={project.slug} data-reveal>
              <Link to={`/projects/${project.slug}`} navigate={navigate} className="index-image"><img src={project.image} alt={project.alt} /></Link>
              <div className="index-meta"><span>{project.chapter}</span><div><h2><Link to={`/projects/${project.slug}`} navigate={navigate}>{project.name}</Link></h2><p>{project.location} · {project.type} · {project.year}</p></div></div>
            </article>
          ))}
        </div>
      </section>
      <CallToAction navigate={navigate} />
    </>
  );
}

function ProjectDetail({ project, navigate }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <section className="detail-hero dark-section">
        <img src={project.image} alt={project.alt} />
        <div className="detail-title"><p className="kicker light">Project {project.chapter} · Concept content</p><h1>{project.name}</h1><span>{project.location} · {project.year}</span></div>
      </section>
      <section className="project-facts ivory-section" data-reveal>
        <div><span>Type</span><strong>{project.type}</strong></div><div><span>Scope</span><strong>{project.scope}</strong></div><div><span>Services</span><strong>{project.services}</strong></div>
      </section>
      <section className="project-narrative ivory-section" data-reveal>
        <div><p className="kicker">The brief</p><h2>{project.brief}</h2></div>
        <div className="narrative-copy"><article><h3>Challenge</h3><p>{project.challenge}</p></article><article><h3>Design response</h3><p>{project.response}</p></article><article><h3>Outcome</h3><p>{project.outcome}</p></article></div>
      </section>
      <section className="detail-gallery dark-section">
        <img className="wide" src={project.image} alt={`${project.name} concept, wide architectural view`} loading="lazy" />
        <div className="gallery-pair"><img src="/images/material-study.jpg" alt="Concept material palette detail" loading="lazy" /><img src="/images/detail-lighting.jpg" alt="Concept lighting and joinery detail" loading="lazy" /></div>
      </section>
      <nav className="project-pagination ivory-section" aria-label="Other projects"><Link to={`/projects/${prev.slug}`} navigate={navigate}><span>Previous</span><strong>{prev.name}</strong></Link><Link to={`/projects/${next.slug}`} navigate={navigate}><span>Next</span><strong>{next.name}</strong></Link></nav>
    </>
  );
}

function StudioPage({ navigate }) {
  return (
    <>
      <PageIntro eyebrow="The studio · Replaceable concept copy" title="Thoughtful rooms. Clear decisions." text="[Studio Name] is presented here as a concept practice. Founder, team and biography content should be replaced after the client meeting." />
      <section className="studio-portrait espresso-section" data-reveal><img src="/images/studio-table.jpg" alt="Concept studio worktable with samples and drawings" /><div><p className="kicker light">Founder introduction placeholder</p><h2>Design begins by paying attention.</h2><p>[Founder Name] leads the studio with a focus on atmosphere, practical clarity and the small details that make a room feel inevitable. Replace this paragraph with the founder’s real story, background and point of view.</p></div></section>
      <section className="values ivory-section" data-reveal><p className="kicker">How we think</p><div className="value-list"><article><span>01</span><h3>Read the place</h3><p>Architecture, context, light and use come before style.</p></article><article><span>02</span><h3>Edit with purpose</h3><p>Every material and object earns its place in the whole.</p></article><article><span>03</span><h3>Design for real life</h3><p>Beauty lasts when planning, comfort and maintenance are resolved.</p></article></div></section>
      <section className="team-section sienna-section" data-reveal><div><p className="kicker light">Team area</p><h2>A small, senior studio.</h2></div><p>This area is reserved for real team portraits, roles and biographies. Until discovery is complete, it intentionally avoids invented credentials or personalities.</p></section>
      <CallToAction navigate={navigate} />
    </>
  );
}

function ServicesPage({ navigate }) {
  const process = [
    ["01", "Discovery", "We clarify ambition, constraints, audience, budget and the emotional register of the project."],
    ["02", "Concept", "A narrative, spatial principles and early material direction establish the project’s point of view."],
    ["03", "Space planning", "Plans are tested against movement, operations, furniture and the realities of daily use."],
    ["04", "Design development", "Joinery, lighting, finishes and key details are coordinated into a coherent whole."],
    ["05", "Material selection", "Samples are reviewed for colour, tactility, performance, maintenance and responsible sourcing."],
    ["06", "Execution", "The design is documented and supported through procurement, site coordination and installation."],
    ["07", "Handover", "Final checks, styling and project information complete the transition into use."],
  ];
  return (
    <>
      <PageIntro eyebrow="Services & process" title="One narrative, resolved at every scale." text="The scope is tailored to each commission, from early direction and spatial strategy through detailing, procurement and handover." />
      <section className="service-split dark-section" data-reveal><article><p className="kicker light">Commercial</p><h2>Places people choose to return to.</h2><p>Hospitality, retail and workplace projects shaped around customer experience, operations and a strong sense of identity.</p><ul><li>Interior concept and brand translation</li><li>Customer journey and space planning</li><li>Materials, lighting and bespoke detail</li><li>Furniture, styling and installation</li></ul></article><article><p className="kicker light">Private</p><h2>Homes grounded in how you live.</h2><p>Residential interiors that respond to architecture, routine, collections and the changing needs of a household.</p><ul><li>Interior architecture and planning</li><li>Kitchens, bathrooms and bespoke joinery</li><li>Materials, lighting and furnishing</li><li>Art, objects and final styling</li></ul></article></section>
      <section className="process ivory-section"><div className="section-heading" data-reveal><p className="kicker">A clear route through complexity</p><h2>From discovery to handover.</h2></div><ol>{process.map(([no, title, text]) => <li key={no} data-reveal><span>{no}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <CallToAction navigate={navigate} />
    </>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {};
    if (!data.get("name")?.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.get("email") || "")) next.email = "Enter a valid email address.";
    if (!data.get("projectType")) next.projectType = "Choose a project type.";
    if (!data.get("message")?.trim()) next.message = "Tell us a little about the project.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };
  return (
    <>
      <PageIntro eyebrow="Start a project" title="Tell us what you are imagining." text="A few practical details help us understand the shape of your project. This concept form does not send data yet; delivery details will be agreed after discovery." />
      <section className="contact-layout ivory-section">
        <aside><p className="kicker">Before you begin</p><h2>Useful beginnings are honest and specific.</h2><p>Share what is known, what is undecided and what the space needs to achieve. Approximate details are completely fine at this stage.</p><div className="contact-note"><span>Prefer email?</span><strong>studio@example.com</strong><small>Replace with the studio’s real contact details.</small></div></aside>
        {submitted ? <div className="success-message" role="status" tabIndex="-1"><p className="kicker">Enquiry noted</p><h2>Thank you. This is the intended success state.</h2><p>In the live website, the studio would receive your enquiry and reply with next steps. No information was sent from this concept.</p><button type="button" className="button" onClick={() => setSubmitted(false)}>Send another enquiry</button></div> :
        <form noValidate onSubmit={submit}>
          <div className="field-pair"><Field label="Name" name="name" required error={errors.name} /><Field label="Email" name="email" type="email" required error={errors.email} /></div>
          <div className="field-pair"><Field label="Phone" name="phone" type="tel" /><Select label="Project type" name="projectType" required error={errors.projectType} options={["Commercial", "Private residence", "Hospitality", "Retail", "Workplace", "Other"]} /></div>
          <div className="field-pair"><Field label="Location" name="location" /><Field label="Approximate area" name="area" placeholder="e.g. 220 sq m" /></div>
          <div className="field-pair"><Select label="Budget range" name="budget" options={["To be discussed", "£100k–£250k", "£250k–£500k", "£500k+"]} /><Select label="Preferred timeline" name="timeline" options={["To be discussed", "Within 6 months", "6–12 months", "12–24 months", "24+ months"]} /></div>
          <fieldset><legend>Services required</legend><div className="checks">{["Interior architecture", "Space planning", "Material selection", "Furniture & styling", "Execution support"].map((item) => <label key={item}><input type="checkbox" name="services" value={item} /> <span>{item}</span></label>)}</div></fieldset>
          <label className="field"><span>Project message *</span><textarea name="message" rows="5" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />{errors.message && <small className="error" id="message-error">{errors.message}</small>}</label>
          <button className="button" type="submit">Send project enquiry</button>
        </form>}
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required, error, placeholder }) {
  return <label className="field"><span>{label}{required ? " *" : ""}</span><input name={name} type={type} placeholder={placeholder} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} />{error && <small className="error" id={`${name}-error`}>{error}</small>}</label>;
}

function Select({ label, name, required, error, options }) {
  return <label className="field"><span>{label}{required ? " *" : ""}</span><select name={name} defaultValue="" aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}><option value="" disabled>Select</option>{options.map((option) => <option key={option}>{option}</option>)}</select>{error && <small className="error" id={`${name}-error`}>{error}</small>}</label>;
}

function CallToAction({ navigate }) {
  return <section className="cta-section oxblood-section" data-reveal><p className="kicker light">Have a space in mind?</p><h2>Begin with a conversation.</h2><Link to="/contact" navigate={navigate} className="button light-button">Start a project</Link></section>;
}

export function App() {
  const [path, navigate] = useRoute();
  useReveal(path);
  let page;
  if (path === "/" || path === "") page = <Home navigate={navigate} />;
  else if (path === "/projects") page = <ProjectsPage navigate={navigate} />;
  else if (path.startsWith("/projects/")) {
    const project = projects.find((item) => `/projects/${item.slug}` === path) || projects[0];
    page = <ProjectDetail project={project} navigate={navigate} />;
  } else if (path === "/studio") page = <StudioPage navigate={navigate} />;
  else if (path === "/services") page = <ServicesPage navigate={navigate} />;
  else if (path === "/contact") page = <ContactPage />;
  else page = <Home navigate={navigate} />;
  return <><Header path={path} navigate={navigate} /><main className="page-shell" key={path}>{page}</main><Footer navigate={navigate} /></>;
}
