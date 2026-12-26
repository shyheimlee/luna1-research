import type { Metadata } from "next";
import Link from "next/link";
import styles from "./brief.module.css";

export const metadata: Metadata = {
  title: "Shyheim Lee | Professional Profile",
  description: "Experience and selected work across finance, infrastructure and data.",
  alternates: { canonical: "/recruiter" },
};

const projects = [
  { title: "Project Genesis", description: "Illustrative data-center investment and financing model.", href: "/recruiter/projects/lee-data-center", label: "Independent model · illustrative inputs" },
  { title: "Cloud FinOps", description: "Cloud cost allocation and optimization scenarios.", href: "/recruiter/projects/cloud-finops", label: "Independent project · simulated data" },
  { title: "Investment research", description: "Business quality, thesis construction and valuation discipline.", href: "/recruiter/case-studies/investment-research", label: "Research case · dated draft" },
  { title: "Financial operations", description: "Reconciliation, reporting and financial controls.", href: "/recruiter/case-studies/financial-operations", label: "Professional experience · case study" },
] as const;

const timeline = [
  ["Coronado Historical Association", "May 2026–Present · Executive & Finance Assistant · Financial reporting and reconciliations"],
  ["LightEdge Solutions", "Nov 2020–Present · Data Center Operations Technician · Mission-critical operations"],
  ["U.S. Army", "Nov 2015–May 2019 · Supply Specialist & Financial Management Technician"],
  ["San Diego State University", "Finance student · Aztec Investment Fund · Expected graduation May 2027"],
  ["CFA Institute Research Challenge", "2026–2027 · SDSU selected team member · Company and strategic analysis"],
] as const;

export default function RecruiterPage() {
  return <article className={styles.brief}>
    <header className={styles.intro}>
      <p className={styles.kicker}>Professional profile</p>
      <h1>Shyheim Lee</h1>
      <h2>Finance. Infrastructure. Data.</h2>
      <p>Finance student and operations professional connecting financial analysis, infrastructure context and evidence-based decisions.</p>
      <ul className={styles.highlights}><li>Financial reporting and reconciliation experience</li><li>Mission-critical data-center operations</li><li>SDSU finance and applied investment research</li></ul>
      <nav className={styles.links} aria-label="Professional links">
        <a href="/downloads/shyheim-lee-it-tech-finance.pdf" download>Download résumé ↗</a>
        <a href="https://www.linkedin.com/in/shyheim-lee/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="https://github.com/shyheimlee" target="_blank" rel="noopener noreferrer">GitHub profile ↗</a>
        <a href="https://github.com/shyheimlee/luna1-research" target="_blank" rel="noopener noreferrer">Website source ↗</a>
        <Link href="/contact">Contact <span aria-hidden="true">→</span></Link>
      </nav>
    </header>
    <section id="selected-work"><header><h2>Selected work</h2><Link href="/applied-projects">All projects →</Link></header>
      <ul className={styles.rows}>{projects.map(project => <li key={project.href}><Link href={project.href}><span aria-hidden="true">◇</span><span><strong>{project.title}</strong><small>{project.description}<br />{project.label}</small></span><span aria-hidden="true">→</span></Link></li>)}</ul>
    </section>
    <section id="decision-lab"><header><h2>Decision Lab</h2></header><p>Explore the cases and share your perspective in Projects.</p><Link href="/applied-projects#decision-lab">Open Decision Lab →</Link></section>
    <section id="experience"><header><h2>Experience &amp; education</h2></header><ol className={styles.timeline}>{timeline.map(([title, detail]) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}</ol><p><Link href="/recruiter/research-challenge">View Research Challenge work →</Link> <span aria-hidden="true"> · </span><Link href="/recruiter/archive">Full profile archive →</Link></p></section>
  </article>;
}
