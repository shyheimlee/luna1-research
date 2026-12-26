import Link from "next/link";
import { DecisionFeedback } from "./decision-feedback";
import styles from "./decision-lab.module.css";

const cases = [
  { title: "Infrastructure finance", type: "Independent model · illustrative assumptions", problem: "How can a data-center investment be assessed beyond headline returns?", approach: "Connect capacity and power assumptions to operating cash flow, financing and coverage.", finding: "The model separates projected investment returns from debt-service coverage and highlights assumptions requiring diligence.", href: "/recruiter/projects/lee-data-center", evidence: "Open the model" },
  { title: "Cloud cost optimization", type: "Independent project · simulated data", problem: "How can cloud costs be connected to usage and allocation?", approach: "Analyze simulated consumption, allocations and alternative optimization scenarios.", finding: "Scenario outputs are estimates, not claimed realized savings; assumptions and limitations remain visible.", href: "/recruiter/projects/cloud-finops", evidence: "Review the dashboard" },
  { title: "Investment research", type: "Independent research · dated draft", problem: "How should business quality be weighed against the price paid?", approach: "Examine the business model, thesis, risks and valuation questions in the existing Costco memo.", finding: "The case separates qualitative evidence from valuation work that remains incomplete.", href: "/recruiter/case-studies/investment-research", evidence: "Read the case study" },
  { title: "Financial operations", type: "Professional experience · case study", problem: "How can financial records support reliable reporting and review?", approach: "Use reconciliations, supporting documentation and repeatable controls.", finding: "The case describes the workflow and its evidence without disclosing employer data.", href: "/recruiter/case-studies/financial-operations", evidence: "Read the case study" },
] as const;

export function DecisionLab() {
  return <section id="decision-lab" className={styles.lab} aria-labelledby="decision-lab-title">
    <h2 id="decision-lab-title">Decision Lab</h2>
    <p>Explore the problem, approach and evidence behind each case.</p>
    <DecisionFeedback />
    <div className={styles.cases}>{cases.map(item => <details key={item.title}>
      <summary><span>{item.title}<small>{item.type}</small></span><span aria-hidden="true">+</span></summary>
      <dl><div><dt>Business problem</dt><dd>{item.problem}</dd></div><div><dt>Analytical approach</dt><dd>{item.approach}</dd></div><div><dt>Finding</dt><dd>{item.finding}</dd></div></dl>
      <Link href={item.href}>{item.evidence} →</Link>
    </details>)}</div>
  </section>;
}
