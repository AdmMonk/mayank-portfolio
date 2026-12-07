'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BrainCircuit,
  BriefcaseBusiness, Check, ChevronRight, Code2, Database, ExternalLink,
  FileText, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Network,
  ScanSearch, Sparkles, Terminal, X, Zap
} from 'lucide-react';

type Repo = { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; fork: boolean; updated_at: string };

const featured = [
  {
    number: '01', title: 'Prakriti AI', eyebrow: 'COMPUTER VISION · SUSTAINABILITY',
    description: 'A waste-classification platform that brings deep-learning inference into a practical civic-tech workflow. Built and evaluated an ensemble across 58 waste categories, then integrated confidence-aware predictions into the application backend.',
    metric: '93.07%', metricLabel: 'top-1 validation accuracy',
    stack: ['PyTorch', 'ConvNeXt-Tiny', 'EfficientNetV2-S', 'FastAPI', 'PostgreSQL'],
    href: 'https://github.com/AdmMonk/Prakriti.AI-City-Intelligence-System', icon: 'leaf'
  },
  {
    number: '02', title: 'EduSmart AI', eyebrow: 'GENERATIVE AI · RAG · MEMORY',
    description: 'A memory-aware learning assistant grounded in curriculum content. Combines semantic retrieval, conversational context and session memory to make answers more relevant to the learner’s subject material.',
    metric: '72% → 80%', metricLabel: 'retrieval hit-rate',
    stack: ['LangChain', 'FAISS', 'MiniLM', 'Mistral-7B', 'FastAPI', 'Docker'],
    href: 'https://github.com/AdmMonk/EduSmart.AI-Memory-Aware-Generative-AI-Tutor', icon: 'brain'
  },
  {
    number: '03', title: 'Academic Performance Predictor', eyebrow: 'MACHINE LEARNING · PREDICTIVE ANALYTICS',
    description: 'A student-score regression workflow comparing multiple models and packaging preprocessing with inference in a reproducible scikit-learn pipeline. The selected Ridge model was tuned with cross-validation and exposed through a Flask application.',
    metric: '0.88', metricLabel: 'test-set R² score',
    stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'Flask'],
    href: 'https://github.com/AdmMonk/Academic-Performance-Predictor', icon: 'chart'
  },
  {
    number: '04', title: 'Medical Report Analyzer', eyebrow: 'NLP · DOCUMENT INTELLIGENCE',
    description: 'An NLP application for turning lengthy medical reports into concise, structured summaries. Includes extractive, abstractive and hybrid summarization, preprocessing, named-entity recognition, a Streamlit interface and batch CLI workflow.',
    metric: '3 approaches', metricLabel: 'summarization strategies',
    stack: ['Python', 'NLP', 'NER', 'Streamlit'],
    href: 'https://github.com/AdmMonk/Medical-Report-Analyzer', icon: 'scan'
  },
  {
    number: '05', title: 'OCR to Geospatial Platform', eyebrow: 'OCR · GEOSPATIAL · ENGINEERING',
    description: 'During a software development internship at DRDO (ISSA), built an offline OCR-to-geospatial workflow for multilingual printed and handwritten tables, extracting coordinates and plotting records on cached maps in a constrained environment.',
    metric: '3 sec', metricLabel: 'per document (reported)',
    stack: ['Python', 'Spring Boot', 'Angular', 'PostGIS', 'OCR'],
    href: 'https://github.com/AdmMonk', icon: 'map'
  },
  {
    number: '06', title: 'Wine Quality Analysis System', eyebrow: 'MLOPS · REGRESSION · DEPLOYMENT',
    description: 'A modular regression pipeline covering ingestion, schema validation, preprocessing, training, evaluation and deployment-ready inference. Experiment runs are tracked to support reproducibility.',
    metric: '0.64', metricLabel: 'RMSE on internship pipeline',
    stack: ['Python', 'scikit-learn', 'MLflow', 'DagsHub', 'Flask'],
    href: 'https://github.com/AdmMonk/Wine-Quality-Analysis-System', icon: 'chart'
  }
];

const skills = [
  { title: 'Machine Learning & Deep Learning', icon: BrainCircuit, items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'XGBoost', 'OpenCV', 'CNNs', 'Transfer Learning', 'Ensemble Models', 'Hyperparameter Tuning'] },
  { title: 'Generative AI & NLP', icon: Network, items: ['LLMs', 'RAG', 'LangChain', 'LangGraph', 'Hugging Face', 'Sentence Transformers', 'FAISS', 'ChromaDB', 'Ollama', 'vLLM'] },
  { title: 'MLOps & Backend', icon: Terminal, items: ['MLflow', 'DagsHub', 'Docker', 'FastAPI', 'Flask', 'REST APIs', 'Spring Boot', 'AWS (basic)', 'Git', 'GitHub'] },
  { title: 'Programming & Data', icon: Database, items: ['Python', 'SQL', 'Java (basic)', 'JavaScript (basic)', 'C (basic)', 'pandas', 'NumPy', 'PostgreSQL', 'PostGIS', 'MongoDB', 'MySQL'] }
];

const experience = [
  { role: 'Software Development Intern', org: 'DRDO — ISSA', place: 'New Delhi, India', date: 'Jun 2025 — Aug 2025', detail: 'Developed an offline OCR-to-geospatial platform using Python, Spring Boot, Angular and PostGIS. Improved recognition on scanned Chinese and Urdu handwriting test sets, and optimized spatial lookup, duplicate detection and cached map tiles.' },
  { role: 'AI/ML Intern', org: 'Sparks to Ideas', place: 'Ahmedabad · Remote', date: 'Feb 2025 — Mar 2025', detail: 'Built a six-stage, YAML-configured regression pipeline on 1,600 wine samples. Automated ingestion, validation and preprocessing, tracked experiments with MLflow on DagsHub, and served predictions through a Flask REST API.' }
];

const achievements = [
  'Research paper on Prakriti AI accepted at the International Journal for Innovative Research in Multidisciplinary Field',
  'Finalist — Code Unnati Innovation Marathon 2.0 and 4.0 (top 25 teams in India)',
  'Winner — FinTech sector, Model Business Summit 2024',
  'Winner — Tantragyan 2025',
  'Regional selection — Maharashtra State Innovation Council'
];

const certifications = ['Udemy — Python for Data Science & Machine Learning', 'Udemy — Complete MLOps', 'ISTE LTCoE — Multimodal LLMs, RAGs & AI Agents', 'SAP — Emerging Technologies', 'IBM — Enterprise-grade AI', 'IBM — Enterprise Data Science'];

const allPublicFallback = [
  'Morse-Code-Trainer', 'Morse-Code-Trainer-with-Hint-Button', 'Wine-Quality-Analysis-System', 'Medical-Report-Analyzer',
  'Academic-Performance-Predictor', 'Prakriti.AI-City-Intelligence-System', 'Grafana-Cloud-Visualization-for-Credit-Card-Data',
  'TextSummarizer', 'Blog-Generator-using-AWS-Bedrock', 'Basics-of-RAG-Pipeline',
  'EduSmart.AI-Memory-Aware-Generative-AI-Tutor', 'Banking-Churn-Analysis-using-Simple-ANN'
];

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}<span>{label}</span><ArrowUpRight size={14}/></a>;
}

export default function Home() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [repoLoading, setRepoLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/AdmMonk/repos?per_page=100&sort=updated')
      .then(r => { if (!r.ok) throw new Error('GitHub API unavailable'); return r.json(); })
      .then((data: Repo[]) => setRepos(data.filter(r => !r.fork && r.name !== 'AdmMonk')))
      .catch(() => setRepos([]))
      .finally(() => setRepoLoading(false));
  }, []);

  const languages = useMemo(() => ['All', ...Array.from(new Set(repos.map(r => r.language).filter(Boolean) as string[])).sort()], [repos]);
  const visibleRepos = useMemo(() => repos.filter(r => filter === 'All' || r.language === filter), [repos, filter]);

  const nav = <>
    <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
    <a href="#work" onClick={() => setMobileOpen(false)}>Selected work</a>
    <a href="#experience" onClick={() => setMobileOpen(false)}>Experience</a>
    <a href="#skills" onClick={() => setMobileOpen(false)}>Toolkit</a>
    <a href="#contact" className="nav-contact" onClick={() => setMobileOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a>
  </>;

  return <main>
    <div className="noise" aria-hidden="true"/>
    <header className="topbar">
      <a className="wordmark" href="#top"><span className="mark">M<span>.</span></span><span>MAYANK TIWARI</span></a>
      <nav className="desktop-nav">{nav}</nav>
      <button className="mobile-toggle" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
      {mobileOpen && <nav className="mobile-nav">{nav}</nav>}
    </header>

    <section className="hero section-wrap" id="top">
      <div className="hero-copy">
        <div className="availability"><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></div>
        <p className="hero-kicker">AI/ML ENGINEER <span>·</span> THANE, INDIA</p>
        <h1>Building intelligence<br/><em>into the real world.</em></h1>
        <p className="hero-intro">I’m Mayank — an AI/ML engineer working across machine learning, Generative AI, computer vision and MLOps. I turn complex ideas into thoughtful, deployable systems.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
          <a className="button button-quiet" href="mailto:work.mayanktiwari@gmail.com">Get in touch <ArrowUpRight size={16}/></a>
        </div>
        <div className="hero-socials">
          <IconLink href="https://github.com/AdmMonk" label="GitHub"><Github size={16}/></IconLink>
          <IconLink href="https://www.linkedin.com/in/mayank-tiwari04/" label="LinkedIn"><Linkedin size={16}/></IconLink>
          <IconLink href="mailto:work.mayanktiwari@gmail.com" label="Email"><Mail size={16}/></IconLink>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="portrait-frame"><Image src="/mayank.webp" alt="Portrait of Mayank Tiwari" fill priority sizes="(max-width: 900px) 75vw, 430px" className="portrait"/></div>
        <div className="portrait-label"><span className="label-dot"/> BUILD · LEARN · SHIP</div>
        <div className="float-card float-card-top"><span className="float-icon"><BrainCircuit size={17}/></span><span><b>Applied AI</b><small>From model to product</small></span></div>
        <div className="float-card float-card-bottom"><span className="float-icon purple"><Zap size={17}/></span><span><b>Production minded</b><small>Reliable · Modular · Measurable</small></span></div>
        <div className="visual-index">01 / 05</div>
      </div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
    </section>

    <section className="proof-strip"><div className="proof-inner">
      <div><strong>8.88<span>/10</span></strong><small>ACADEMIC CGPA</small></div>
      <div><strong>93.07<span>%</span></strong><small>PRAKRITI AI TOP-1</small></div>
      <div><strong>2<span>×</span></strong><small>INDUSTRY INTERNSHIPS</small></div>
      <div><strong>58</strong><small>WASTE CLASSES EVALUATED</small></div>
    </div></section>

    <section className="signal-section section-wrap" aria-label="Engineering signature">
      <div className="signal-head">
        <div><p className="eyebrow">SIGNATURE / MY ENGINEERING LOOP</p><h2>Not just models.<br/><em>Systems that move.</em></h2></div>
        <div className="signal-status"><span className="signal-ping"/> SYSTEM THINKING // ACTIVE</div>
      </div>
      <div className="signal-console">
        <div className="console-bar"><span><i/><i/><i/></span><b>mayank@build-lab:~</b><small>ENGINEERING_LOOP.py</small></div>
        <div className="signal-flow">
          <div className="signal-node"><span className="node-index">01</span><BrainCircuit/><b>UNDERSTAND</b><small>Problem framing</small></div>
          <div className="signal-wire"><span/></div>
          <div className="signal-node"><span className="node-index">02</span><ScanSearch/><b>EXPERIMENT</b><small>Data · Models · Metrics</small></div>
          <div className="signal-wire"><span/></div>
          <div className="signal-node"><span className="node-index">03</span><Code2/><b>ENGINEER</b><small>APIs · Pipelines · UX</small></div>
          <div className="signal-wire"><span/></div>
          <div className="signal-node"><span className="node-index">04</span><Zap/><b>SHIP</b><small>Measure · Improve</small></div>
        </div>
        <div className="console-foot"><span><b>●</b> PIPELINE READY</span><span>RESEARCH → RELIABLE PRODUCT</span><span>BUILD 2026.12</span></div>
      </div>
      <div className="signal-caption"><span>MY DIFFERENTIATOR</span><p>I care about the full journey: from a measurable experiment to a useful, deployable product.</p></div>
    </section>

    <section className="section-wrap about-section" id="about">
      <div className="section-heading"><p className="eyebrow">01 / A LITTLE ABOUT ME</p><h2>Curiosity meets<br/><em>engineering discipline.</em></h2></div>
      <div className="about-content"><p className="about-lead">I enjoy the space between a promising model and a solution people can actually use.</p><p>My experience spans offline OCR systems, end-to-end machine learning pipelines, retrieval-augmented generation and intelligent applications. I care about more than model scores: clean architecture, reproducibility, measurable evaluation and useful interfaces matter just as much.</p><p>Whether I’m improving multilingual document extraction or building a memory-aware AI tutor, my approach stays the same: understand the problem, measure what matters, and build with purpose.</p><div className="about-note"><Sparkles size={17}/><span>Currently exploring agentic workflows, retrieval systems and practical ways to ship AI responsibly.</span></div></div>
    </section>

    <section className="work-section" id="work"><div className="section-wrap">
      <div className="section-heading work-heading"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Ideas, engineered<br/><em>into impact.</em></h2></div><p className="heading-aside">A selection of projects across applied AI, machine learning and intelligent systems. Each one is a chance to solve a real problem with measurable outcomes.</p></div>
      <div className="project-grid">{featured.map((p, i) => <article className={`project-card project-${i+1}`} key={p.number}>
        <div className="project-top"><span className="project-number">{p.number} / FEATURED</span><a href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} repository`}><ArrowUpRight size={19}/></a></div>
        <p className="project-eyebrow">{p.eyebrow}</p><h3>{p.title}</h3><p className="project-description">{p.description}</p>
        <div className="project-metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div>
        <div className="tag-row">{p.stack.map(t => <span className="tag" key={t}>{t}</span>)}</div>
        <a className="project-link" href={p.href} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15}/></a>
      </article>)}</div>
    </div></section>

    <section className="section-wrap repo-section"><div className="repo-head"><div><p className="eyebrow">03 / OPEN SOURCE & EXPERIMENTS</p><h2>More from the<br/><em>workbench.</em></h2></div><a className="text-link" href="https://github.com/AdmMonk?tab=repositories" target="_blank" rel="noreferrer">All GitHub repositories <ArrowUpRight size={16}/></a></div>
      {repoLoading ? <div className="repo-loading">Fetching public repositories from GitHub…</div> : repos.length ? <>
        <div className="filter-row">{languages.map(l => <button key={l} className={filter === l ? 'filter active' : 'filter'} onClick={() => setFilter(l)}>{l}</button>)}</div>
        <div className="repo-grid">{visibleRepos.map(r => <a className="repo-card" href={r.html_url} target="_blank" rel="noreferrer" key={r.id}><div className="repo-card-top"><Code2 size={17}/><ArrowUpRight size={15}/></div><h3>{r.name.replaceAll('-', ' ').replaceAll('_', ' ')}</h3><p>{r.description || 'An open-source project and ongoing engineering experiment.'}</p><div className="repo-meta"><span>{r.language || 'Repository'}</span><span>Updated {new Date(r.updated_at).toLocaleDateString('en-IN', {month:'short', year:'numeric'})}</span></div></a>)}</div>
      </> : <div className="repo-grid">{allPublicFallback.map(name => <a className="repo-card" href={`https://github.com/AdmMonk/${name}`} target="_blank" rel="noreferrer" key={name}><div className="repo-card-top"><Code2 size={17}/><ArrowUpRight size={15}/></div><h3>{name.replaceAll('-', ' ').replaceAll('_', ' ')}</h3><p>Explore the source code, implementation notes and project history on GitHub.</p><div className="repo-meta"><span>GitHub repository</span><span>Public</span></div></a>)}</div>}
    </section>

    <section className="experience-section" id="experience"><div className="section-wrap"><div className="section-heading"><p className="eyebrow">04 / EXPERIENCE & EDUCATION</p><h2>Learning by<br/><em>building things.</em></h2></div>
      <div className="timeline">{experience.map((e, i) => <div className="timeline-item" key={e.org}><div className="timeline-marker">0{i+1}</div><div className="timeline-main"><div className="timeline-title"><div><h3>{e.role}</h3><p>{e.org} <span>·</span> {e.place}</p></div><time>{e.date}</time></div><p className="timeline-detail">{e.detail}</p></div></div>)}
        <div className="timeline-item education-item"><div className="timeline-marker"><GraduationCap size={17}/></div><div className="timeline-main"><div className="timeline-title"><div><h3>B.E. — Computer Science Engineering (Data Science)</h3><p>Lokmanya Tilak College of Engineering <span>·</span> Navi Mumbai</p></div><time>2022 — 2026</time></div><p className="timeline-detail">CGPA: 8.88 / 10</p></div></div>
      </div>
    </div></section>

    <section className="section-wrap skills-section" id="skills"><div className="section-heading"><p className="eyebrow">05 / THE TOOLKIT</p><h2>Tools for turning<br/><em>ideas into systems.</em></h2></div><div className="skills-grid">{skills.map(s => {const I=s.icon;return <div className="skill-card" key={s.title}><div className="skill-title"><I size={19}/><h3>{s.title}</h3></div><div className="skill-tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>})}</div></section>

    <section className="recognition-section"><div className="section-wrap recognition-wrap"><div><p className="eyebrow">A FEW MILESTONES</p><h2>Progress worth<br/><em>celebrating.</em></h2></div><div><div className="achievement-list">{achievements.map((a,i)=><div className="achievement" key={a}><span>0{i+1}</span><Award size={17}/><p>{a}</p></div>)}</div><div className="cert-block"><p className="eyebrow">SELECTED CERTIFICATIONS</p><div className="cert-tags">{certifications.map(c=><span key={c}>{c}</span>)}</div></div></div></div></section>

    <section className="contact-section" id="contact"><div className="section-wrap contact-wrap"><p className="eyebrow">HAVE A PROBLEM WORTH SOLVING?</p><h2>Let’s build something<br/><em>meaningful.</em></h2><p className="contact-copy">Interested in applied AI, intelligent products or thoughtful engineering? I’d be glad to connect.</p><a className="button button-primary contact-button" href="mailto:work.mayanktiwari@gmail.com">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-bottom"><a href="mailto:work.mayanktiwari@gmail.com"><Mail size={15}/> work.mayanktiwari@gmail.com</a><span><MapPin size={15}/> Thane, India</span><div className="contact-social"><a href="https://github.com/AdmMonk" target="_blank" rel="noreferrer"><Github size={17}/></a><a href="https://www.linkedin.com/in/mayank-tiwari04/" target="_blank" rel="noreferrer"><Linkedin size={17}/></a></div></div></div></section>
    <footer className="footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#top"><span className="mark">M<span>.</span></span><span>MAYANK TIWARI</span></a><span>Designed with intent. Built to keep evolving.</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  </main>;
}
