import Link from 'next/link';
import { ChevronRight, type LucideIcon, Building2, Cloud, ChartColumn, BookOpen, Leaf, Calculator, ChartSpline, ShieldCheck, ChevronDown, ArrowRight } from 'lucide-react';
import { professionalCaseStudies, caseStudyHref } from '@/data/professional-case-studies';
import { leeHref } from '@/lib/lee-data-center';
import { DecisionLab } from '@/components/decision-lab';
import styles from './directory.module.css';

export const metadata = { title: 'Projects', description: 'Explore Shy Lee’s financial models, cloud applications and equity research.', alternates: { canonical: '/applied-projects' } };

type Project = { title: string; detail: string; href?: string; icon: LucideIcon };
const projects: Project[] = [
  { title: 'Project Genesis', detail: '10 MW data center investment model', icon: Building2, href: leeHref },
  { title: 'Luna1 CloudSpend', detail: 'Cloud spending and VM utilization', icon: Cloud, href: '/cloudspend' },
  { title: 'WD-40 Company', detail: 'Equity research · NASDAQ WDFC', icon: BookOpen, href: '/recruiter/research-challenge' },
  { title: 'Cloud FinOps', detail: 'Cost optimization and Power BI', icon: ChartColumn, href: '/recruiter/projects/cloud-finops' },
  { title: 'Nonprofit FP&A', detail: 'Budget and variance dashboard', icon: Calculator, href: '/recruiter/projects/nonprofit-fpa-dashboard' },
  { title: 'Data Centers & Clean Energy', detail: 'Electricity demand and investment', icon: Leaf, href: '/applied-projects/clean-energy' },
];

const auditSource = {
  title: 'Inspector General’s FY2025 financial statement audit overview',
  href: 'https://www.dodig.mil/reports.html/Article/4484312/the-fy-2025-dow-financial-statement-audit-explained-report-no-dowig-2026-081/',
};

const architecture = [
  ['Source systems', 'Synthetic orders, invoices, payments and asset registers'],
  ['PostgreSQL on AWS', 'Common record format with source IDs and change history'],
  ['SQL controls', 'Match records, test exceptions and retain supporting evidence'],
  ['Power BI', 'Executive oversight with links to individual investigations'],
] as const;

function SmaPreview() {
  return <li id="sma-confluence">
    <details className={styles.aegis}>
      <summary>
        <ChartSpline size={21} strokeWidth={1.6} aria-hidden/>
        <strong>SMA Confluence</strong>
        <span>Technical research overview</span>
        <small>Planned — 2027</small>
        <ChevronDown size={18} aria-hidden/>
      </summary>
      <div className={styles.overview}>
        <p className={styles.category}>Quantitative Research · Historical Price Analysis</p>
        <h2>Can historical prices and moving averages inform a testable research question?</h2>
        <p>This planned research project will examine how historical price levels and simple moving averages may be studied together. The investment thesis and exact testing rules remain in development; no strategy, results or investment conclusions are being presented.</p>
        <h3>Plan of action</h3>
        <ol>
          <li><strong>Define the question</strong><span>Develop the thesis, research universe and explicit conditions to test.</span></li>
          <li><strong>Prepare the data</strong><span>Identify suitable historical sources and document adjustments, coverage and limitations.</span></li>
          <li><strong>Design the experiment</strong><span>Specify comparisons, evaluation periods and safeguards against hindsight bias.</span></li>
          <li><strong>Review the evidence</strong><span>Evaluate results and limitations before documenting any conclusions.</span></li>
        </ol>
        <p>Planned for 2027. No historical backtest or performance results are available.</p>
      </div>
    </details>
  </li>;
}

function NeptunePreview() {
  return <li id="aegis">
    <details id="neptune" className={styles.aegis}>
      <summary>
        <ShieldCheck size={21} strokeWidth={1.6} aria-hidden/>
        <strong>Financial Integrity &amp; Audit – Project Neptune</strong>
        <span>Technical research overview</span>
        <small>Planned — 2027</small>
        <ChevronDown size={18} aria-hidden/>
      </summary>
      <div className={styles.overview}>
        <p className={styles.category}>Financial Systems Engineering · Forensic Analytics · Government Finance</p>
        <h2>Can a shared financial record make discrepancies easier to investigate?</h2>
        <p>Project Neptune will examine how fragmented legacy systems can contribute to unreliable reporting, transaction discrepancies, gaps in audit evidence and weak asset accountability. The study will test whether centralizing records, automating reconciliation and continuously testing controls can help investigators trace exceptions.</p>
        <p>Public Department of Defense audits inspired this independent proposal. It has no government affiliation or partnership and will use synthetic data only, with no access to government systems.</p>
        <a href={auditSource.href}>{auditSource.title}</a>
        <figure>
          <figcaption>Conceptual financial data architecture</figcaption>
          <ol>{architecture.map(([title, description], index) =>
            <li key={title}>
              <strong>{title}</strong><span>{description}</span>
              {index < architecture.length - 1 && <ArrowRight size={18} aria-hidden/>}
            </li>)}</ol>
        </figure>
        <h3>Proposed study</h3>
        <p>The simulation will distribute 100,000 financial records across disconnected systems. A separate answer key will identify deliberately introduced discrepancies, such as duplicate payments, unmatched invoices and missing asset records. Comparing automated flags with that key will show which errors the controls catch, miss or flag incorrectly.</p>
        <div className={styles.columns}>
          <div><h3>Planned capabilities</h3>
            <ul>
              <li>Reconcile transactions across financial systems.</li>
              <li>Detect duplicate payments and expenditures.</li>
              <li>Match purchase orders, invoices and payments.</li>
              <li>Verify inventory and asset records.</li>
              <li>Flag unusual transactions for investigation.</li>
              <li>Trace audit evidence back to source records.</li>
              <li>Monitor internal controls continuously.</li>
              <li>Summarize exceptions in an executive dashboard.</li>
            </ul>
          </div>
          <div><h3>Evaluation metrics</h3>
            <ul>
              <li>Reconciliation accuracy</li>
              <li>Anomaly detection precision and recall</li>
              <li>Unreconciled transaction value</li>
              <li>Audit evidence completeness</li>
              <li>Investigation processing time</li>
              <li>False-positive rate</li>
            </ul>
            <p>Development and testing are planned for 2027. No performance results or findings are available.</p>
          </div>
        </div>
      </div>
    </details>
  </li>;
}

export default function Projects() {
  return <article className={styles.directory}>
    <header><h1>Projects</h1><Link href="#decision-lab">Decision Lab · Share feedback ↓</Link><Link href="/applied-projects/hiring-manager-guide">Hiring Manager Guide</Link></header>
    <ul aria-label="Projects">{projects.map(({title, detail, icon: Icon, href}) => {
      const contents = <><Icon size={21} strokeWidth={1.6} aria-hidden/><strong>{title}</strong><span>{detail}</span></>;
      return <li key={title}>{href
        ? <Link href={href} aria-label={title}>{contents}<ChevronRight size={18} aria-hidden/></Link>
        : <div>{contents}<small>Pending <ChevronDown size={15} aria-hidden/></small></div>}</li>;
    })}<SmaPreview/><NeptunePreview/></ul>
    <DecisionLab />
    <section id="professional-case-studies">
      <small>Case studies</small>
      <h2>Three perspectives. A shared analytical discipline.</h2>
      <div>{professionalCaseStudies.map(study => <Link key={study.slug} href={caseStudyHref(study.slug)}>{study.category}<ChevronRight size={17} aria-hidden/></Link>)}</div>
    </section>
  </article>;
}
