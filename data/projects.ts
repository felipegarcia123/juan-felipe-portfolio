import type { Project } from "@/types/project";
import { profile } from "./profile";

// Content is limited to the scope and results supplied by Juan Felipe.
// heroImage entries point to authentic screenshots in public/projects/<slug>/overview.png
// with their real pixel dimensions (see public/projects/README.md).
export const projects: Project[] = [
  {
    slug: "retention-copilot",
    title: "Retention Copilot",
    category: "Data Science · Banking",
    description: "Profit-driven bank churn prediction and retention campaign prioritization.",
    repositoryUrl: `${profile.links.github}/bank-churn-profit-optimization`,
    heroImage: {
      src: "/projects/retention-copilot/overview.png",
      alt: "Retention Copilot Streamlit app (Spanish interface): campaign parameters in the sidebar, a simulated campaign recommendation with customers to contact, expected preserved revenue, campaign cost and expected incremental benefit, and the start of a call list prioritized by churn probability.",
      width: 3418,
      height: 1974,
      tone: "dark",
      caption: "Interactive scenario simulator. Dashboard figures change with campaign assumptions and are simulated; the evaluated holdout results are reported separately below.",
    },
    technologies: ["Python", "XGBoost", "Scikit-learn", "Streamlit", "Financial Analytics"],
    featured: true,
    overview: [
      "Retention Copilot connects bank churn prediction with a business decision: which customers to prioritize for a retention campaign. The project analyzes 10,000 customers and evaluates both predictive performance and a simulated campaign outcome.",
      "The emphasis is on moving from a model score to a profit-driven prioritization decision, with the financial conclusions kept within the boundaries of the simulation.",
    ],
    problem: ["How can a bank prioritize a retention campaign using churn predictions and a profit-driven objective, rather than contacting every customer?"],
    solution: [
      "Combine churn prediction with retention campaign prioritization. Python, XGBoost and Scikit-learn support the machine learning work; Streamlit and financial analytics connect the project to its application and business context.",
      "Evaluate predictive performance alongside campaign contact volume and simulated incremental profit. This keeps model quality and the proposed business decision visible as separate parts of the analysis.",
    ],
    methodology: [
      { title: "Analysis scope", description: "Analyze a dataset of 10,000 bank customers." },
      { title: "Predictive evaluation", description: "Report ROC-AUC and Average Precision to describe the churn model’s predictive performance." },
      { title: "Campaign simulation", description: "Evaluate retention prioritization under the project’s financial assumptions, including contact volume relative to contacting everyone and simulated incremental profit." },
    ],
    metrics: [
      { value: "10,000", label: "customers analyzed" },
      { value: "0.855", label: "ROC-AUC", highlight: true },
      { value: "0.698", label: "Average Precision", highlight: true },
      { value: "31.5%", label: "fewer contacts than contacting everyone" },
      { value: "US$6,405", label: "simulated incremental profit", highlight: true },
    ],
    resultsNote: "Financial results are simulated under the project’s assumptions. They are not observed revenue or evidence of causal financial impact.",
    limitations: [
      "The financial results describe a simulation, not an observed retention campaign. Outcomes depend on the project’s assumptions and do not establish causal impact.",
      "Model performance metrics alone do not establish the effectiveness of a real retention intervention.",
      "The detailed financial assumptions, dataset provenance, train/test protocol and prioritization rules are not reproduced in this case study. Consult the repository before interpreting or reproducing the results.",
    ],
  },
  {
    slug: "vendor-performance-analysis",
    title: "Vendor Performance Analysis",
    category: "Data Analytics · Business Intelligence",
    description: "Analyzing vendor performance with SQL, Python and Power BI.",
    repositoryUrl: `${profile.links.github}/Vendor_Performance_Analysis-sql-python-powerbi`,
    heroImage: {
      src: "/projects/vendor-performance-analysis/overview.png",
      alt: "Power BI Vendor Performance Dashboard with KPI cards for total sales, purchases, gross profit, profit margin and unsold capital; purchase contribution by top vendors; top vendors and brands by sales; low-performing vendors; and a scatter plot of brand profit margin versus sales.",
      width: 2450,
      height: 1464,
      tone: "light",
    },
    technologies: ["SQL", "Python", "Power BI"],
    overview: ["A vendor performance analysis project using SQL, Python and Power BI. The repository contains the implementation; verified business findings and methodology are not yet included in this case study."],
  },
  {
    slug: "stock-etl-pipeline",
    title: "Stock ETL Pipeline",
    category: "Data Engineering · Cloud",
    description: "An ETL pipeline for financial market data.",
    repositoryUrl: `${profile.links.github}/stock-etl-pipeline`,
    heroImage: {
      src: "/projects/stock-etl-pipeline/overview.png",
      alt: "Stock ETL Pipeline Streamlit dashboard (Spanish interface) for Davivienda preferred shares (PFDAVVNDA.CL): latest close, daily return, 20-day moving average and 20-day volatility, above a candlestick price chart with a 20-day moving average.",
      width: 3412,
      height: 1960,
      tone: "dark",
    },
    overview: ["A data engineering project focused on an ETL pipeline for financial market data. The implementation is available in the repository."],
    // Python, BigQuery, FastAPI and Cloud Run were supplied as possibilities.
    // Confirm the implementation before adding technologies or architecture.
  },
  {
    slug: "medical-chatbot",
    title: "Medical Chatbot with LLMs",
    category: "Applied AI · RAG",
    description: "A portfolio RAG prototype exploring retrieval-augmented responses in a medical chatbot.",
    repositoryUrl: `${profile.links.github}/Medical-Chatbot-with-LLMs`,
    heroImage: {
      src: "/projects/medical-chatbot/overview.png",
      alt: "MediGuide Chat interface from the medical RAG prototype, showing an education-only disclaimer and a sample conversation answering general questions about SARS and VSV.",
      width: 1556,
      height: 1102,
      tone: "light",
      caption: "Portfolio RAG prototype interface. Educational use only — not clinical decision support.",
    },
    technologies: ["Python", "LLMs", "RAG", "LangChain", "Pinecone"],
    status: "Portfolio RAG prototype",
    overview: ["A portfolio prototype exploring large language models and retrieval-augmented generation in a medical chatbot, using Python, LangChain and Pinecone."],
    limitations: [
      "This is a portfolio RAG prototype, not clinical decision support, a clinical tool or a source of medical advice.",
      "No claims are made about medical efficacy, clinical validation or safety. Retrieval and generated responses should not be treated as verified medical guidance.",
    ],
  },
  {
    slug: "bank-loan-analysis",
    title: "Bank Loan Analysis",
    category: "Data Analytics · Banking",
    description: "Exploring 38,576 loan applications through business analysis in Power BI.",
    repositoryUrl: `${profile.links.github}/Bank-Loan-Analysis-using-PowerBI.`,
    heroImage: {
      src: "/projects/bank-loan-analysis/overview.png",
      alt: "Power BI Bank Loan Report, Details page: KPI cards for total applications, funded amount, amount received, average interest rate and average DTI with month-to-date and month-over-month values, a loan-level details table, and State, Grade and Good vs Bad Loan filters.",
      width: 2614,
      height: 1438,
      tone: "dark",
    },
    technologies: ["Power BI"],
    overview: ["Exploratory and business analysis of a bank loan dataset containing 38,576 applications, using Power BI."],
    metrics: [{ value: "38,576", label: "loan applications analyzed" }],
  },
];

export const featuredProject = projects.find((project) => project.featured);
export const moreProjects = projects.filter((project) => !project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
