export type CourseModule = {
  title: string;
  topics: string[];
};

export type CourseFaq = {
  question: string;
  answer: string;
};

export type CourseDetailContent = {
  lessons: string;
  level: string;
  overview: string;
  syllabus: CourseModule[];
  projects: string[];
  roles: string[];
  tools: string[];
  audience: string;
  certification: string;
  faqs: CourseFaq[];
};

export const courseIncludes = [
  "Live instructor-led sessions",
  "Hands-on practice projects",
  "Course material and session recordings",
  "Course completion certificate",
  "Interview preparation guidance",
] as const;

export const courseDetails: Record<string, CourseDetailContent> = {
  "sap-fico": {
    lessons: "90+ sessions",
    level: "Beginner to Advanced",
    overview: "Configure SAP Financial Accounting and Controlling on S/4HANA, from core finance processes through period-end close and an end-to-end implementation project. The programme is organised into 6 modules covering SAP & S/4HANA Fundamentals, General Ledger Accounting, Accounts Payable & Receivable, Asset Accounting, Controlling (CO), Integration & Project.",
    syllabus: [
      {
        title: "SAP & S/4HANA Fundamentals",
        topics: [
          "ERP concepts & SAP landscape",
          "SAP navigation & Fiori launchpad",
          "Enterprise structure in FI",
        ],
      },
      {
        title: "General Ledger Accounting",
        topics: [
          "Chart of accounts & GL master data",
          "Document types, posting keys & number ranges",
          "Fiscal year variants & posting periods",
        ],
      },
      {
        title: "Accounts Payable & Receivable",
        topics: [
          "Vendor & customer master (Business Partner)",
          "Invoice, payment & automatic payment program",
          "Dunning, credit management & reporting",
        ],
      },
      {
        title: "Asset Accounting",
        topics: [
          "Asset classes & depreciation keys",
          "Acquisition, transfer & retirement",
          "Depreciation run & year-end closing",
        ],
      },
      {
        title: "Controlling (CO)",
        topics: [
          "Cost element & cost center accounting",
          "Profit center & internal orders",
          "Product costing & CO-PA basics",
        ],
      },
      {
        title: "Integration & Project",
        topics: [
          "FI-MM & FI-SD integration",
          "Month-end & year-end closing",
          "End-to-end implementation project (ASAP / Activate)",
        ],
      },
    ],
    projects: [
      "Configure a complete company code with GL, AP, AR and Asset Accounting",
      "Automatic payment program and dunning setup for a trading company",
      "Cost center and product costing setup for a manufacturing client",
    ],
    roles: [
      "SAP FICO Consultant",
      "SAP Finance Analyst",
      "SAP FICO Support Consultant",
      "S/4HANA Finance Associate",
    ],
    tools: [
      "SAP S/4HANA",
      "SAP Fiori",
      "SAP GUI",
      "Solution Manager",
    ],
    audience: "B.Com, M.Com, BBA, MBA (Finance), CA / CMA aspirants; Accountants and finance professionals looking to switch to SAP; Freshers with an interest in finance and ERP.",
    certification: "Preparation for SAP Certified Associate – S/4HANA Financial Accounting, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join SAP FICO (S/4HANA Finance)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SAP S/4HANA, SAP Fiori, SAP GUI, Solution Manager.",
      },
      {
        question: "Who can join SAP FICO (S/4HANA Finance) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.Com, M.Com, BBA, MBA (Finance), CA / CMA aspirants; Accountants and finance professionals looking to switch to SAP; Freshers with an interest in finance and ERP.",
      },
      {
        question: "What is the duration of SAP FICO (S/4HANA Finance)?",
        answer: "The course runs for 3 Months with 90+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SAP FICO (S/4HANA Finance)?",
        answer: "Preparation for SAP Certified Associate – S/4HANA Financial Accounting, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SAP FICO (S/4HANA Finance) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "sap-mm": {
    lessons: "80+ sessions",
    level: "Beginner to Advanced",
    overview: "Master procurement and inventory on S/4HANA, including the procure-to-pay cycle, valuation and integration with Finance and Sales. The programme is organised into 6 modules covering SAP & Enterprise Structure, Master Data, Procurement Processes, Inventory Management, Valuation & Invoice Verification, Integration & Project.",
    syllabus: [
      {
        title: "SAP & Enterprise Structure",
        topics: [
          "SAP navigation & S/4HANA overview",
          "Plant, storage location & purchasing organisation",
          "Assignment of organisational units",
        ],
      },
      {
        title: "Master Data",
        topics: [
          "Material master & Business Partner",
          "Purchasing info records & source list",
          "Batch & serial number management",
        ],
      },
      {
        title: "Procurement Processes",
        topics: [
          "Purchase requisition, RFQ & quotation",
          "Purchase orders, contracts & scheduling agreements",
          "Release strategy & approvals",
        ],
      },
      {
        title: "Inventory Management",
        topics: [
          "Goods receipt, issue & transfer posting",
          "Physical inventory",
          "Special stocks: consignment & subcontracting",
        ],
      },
      {
        title: "Valuation & Invoice Verification",
        topics: [
          "Material valuation & account determination",
          "Logistics invoice verification",
          "Split valuation",
        ],
      },
      {
        title: "Integration & Project",
        topics: [
          "MM-FI and MM-SD integration",
          "Pricing procedure in purchasing",
          "End-to-end Procure-to-Pay project",
        ],
      },
    ],
    projects: [
      "Procure-to-Pay setup for a manufacturing company",
      "Release strategy for purchase orders with multi-level approval",
      "Subcontracting and consignment process configuration",
    ],
    roles: [
      "SAP MM Consultant",
      "SAP Procurement Analyst",
      "SAP MM Support Consultant",
      "Supply Chain SAP Executive",
    ],
    tools: [
      "SAP S/4HANA",
      "SAP Fiori",
      "SAP GUI",
      "Excel",
    ],
    audience: "Graduates in any discipline, especially B.E. Mechanical, B.Com, BBA and MBA (Operations); Purchase, stores, supply chain and logistics professionals; Freshers aiming for an SAP functional career.",
    certification: "Preparation for SAP Certified Associate – S/4HANA Sourcing and Procurement, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join SAP MM (Materials Management)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SAP S/4HANA, SAP Fiori, SAP GUI, Excel.",
      },
      {
        question: "Who can join SAP MM (Materials Management) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline, especially B.E. Mechanical, B.Com, BBA and MBA (Operations); Purchase, stores, supply chain and logistics professionals; Freshers aiming for an SAP functional career.",
      },
      {
        question: "What is the duration of SAP MM (Materials Management)?",
        answer: "The course runs for 3 Months with 80+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SAP MM (Materials Management)?",
        answer: "Preparation for SAP Certified Associate – S/4HANA Sourcing and Procurement, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SAP MM (Materials Management) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "sap-sd": {
    lessons: "80+ sessions",
    level: "Beginner to Advanced",
    overview: "Configure the order-to-cash cycle on S/4HANA, covering sales orders, pricing, delivery, billing and credit management. The programme is organised into 6 modules covering SAP & Enterprise Structure, Master Data, Sales Order Processing, Pricing, Shipping & Billing, Advanced & Project.",
    syllabus: [
      {
        title: "SAP & Enterprise Structure",
        topics: [
          "SAP navigation & S/4HANA overview",
          "Sales organisation, distribution channel & division",
          "Sales area & shipping point",
        ],
      },
      {
        title: "Master Data",
        topics: [
          "Customer master (Business Partner)",
          "Material master sales views",
          "Customer-material info records",
        ],
      },
      {
        title: "Sales Order Processing",
        topics: [
          "Sales document types & item categories",
          "Inquiry, quotation & sales order",
          "Copy control & incompletion log",
        ],
      },
      {
        title: "Pricing",
        topics: [
          "Condition technique",
          "Pricing procedure & condition records",
          "Discounts, taxes & freight",
        ],
      },
      {
        title: "Shipping & Billing",
        topics: [
          "Outbound delivery, picking & PGI",
          "Billing documents & invoice types",
          "Revenue account determination",
        ],
      },
      {
        title: "Advanced & Project",
        topics: [
          "Credit management & returns",
          "Intercompany & third-party sales",
          "End-to-end Order-to-Cash project",
        ],
      },
    ],
    projects: [
      "Order-to-Cash implementation for an FMCG distributor",
      "Custom pricing procedure with discounts and taxes",
      "Third-party and intercompany sales configuration",
    ],
    roles: [
      "SAP SD Consultant",
      "SAP Order-to-Cash Analyst",
      "SAP SD Support Consultant",
      "SAP Billing Executive",
    ],
    tools: [
      "SAP S/4HANA",
      "SAP Fiori",
      "SAP GUI",
      "Excel",
    ],
    audience: "Graduates in any discipline, especially B.Com, BBA and MBA (Marketing); Sales, billing, customer service and logistics professionals; Freshers aiming for an SAP functional career.",
    certification: "Preparation for SAP Certified Associate – S/4HANA Sales, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join SAP SD (Sales & Distribution)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SAP S/4HANA, SAP Fiori, SAP GUI, Excel.",
      },
      {
        question: "Who can join SAP SD (Sales & Distribution) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline, especially B.Com, BBA and MBA (Marketing); Sales, billing, customer service and logistics professionals; Freshers aiming for an SAP functional career.",
      },
      {
        question: "What is the duration of SAP SD (Sales & Distribution)?",
        answer: "The course runs for 3 Months with 80+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SAP SD (Sales & Distribution)?",
        answer: "Preparation for SAP Certified Associate – S/4HANA Sales, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SAP SD (Sales & Distribution) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "sap-abap": {
    lessons: "110+ sessions",
    level: "Beginner to Advanced",
    overview: "Build and extend SAP with classic ABAP and ABAP on HANA, including reports, forms, CDS views, OData and Fiori applications. The programme is organised into 6 modules covering ABAP Fundamentals, Data Dictionary, Reports & Forms, Object-Oriented ABAP, Enhancements & Interfaces, ABAP on HANA & RAP.",
    syllabus: [
      {
        title: "ABAP Fundamentals",
        topics: [
          "SAP architecture & ABAP workbench",
          "Data types, internal tables & control statements",
          "Modularisation: functions, subroutines & includes",
        ],
      },
      {
        title: "Data Dictionary",
        topics: [
          "Tables, views & data elements",
          "Search helps & lock objects",
          "Database access with Open SQL",
        ],
      },
      {
        title: "Reports & Forms",
        topics: [
          "Classical, interactive & ALV reports",
          "Smart Forms & Adobe Forms",
          "Module pool programming",
        ],
      },
      {
        title: "Object-Oriented ABAP",
        topics: [
          "Classes, interfaces & inheritance",
          "Exception handling",
          "Design patterns in ABAP",
        ],
      },
      {
        title: "Enhancements & Interfaces",
        topics: [
          "User exits, BADIs & enhancement points",
          "BAPI, RFC & IDoc",
          "BDC & LSMW data migration",
        ],
      },
      {
        title: "ABAP on HANA & RAP",
        topics: [
          "Core Data Services (CDS) views",
          "AMDP & code pushdown",
          "RAP, OData services & Fiori elements",
        ],
      },
    ],
    projects: [
      "ALV sales report with drill-down and Excel download",
      "Invoice print form using Adobe Forms",
      "RAP-based Fiori app with CDS views and OData",
    ],
    roles: [
      "SAP ABAP Developer",
      "SAP ABAP on HANA Consultant",
      "SAP Technical Consultant",
      "SAP Fiori / RAP Developer",
    ],
    tools: [
      "SAP S/4HANA",
      "ABAP Development Tools (Eclipse)",
      "SAP GUI",
      "SAP Fiori",
    ],
    audience: "B.E., B.Tech, BCA, MCA, B.Sc Computer Science graduates; Developers from Java, .NET or other backgrounds; Freshers with basic programming knowledge.",
    certification: "Preparation for SAP Certified Associate – Back-End Developer (ABAP Cloud), plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join SAP ABAP on HANA?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SAP S/4HANA, ABAP Development Tools (Eclipse), SAP GUI, SAP Fiori.",
      },
      {
        question: "Who can join SAP ABAP on HANA training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, BCA, MCA, B.Sc Computer Science graduates; Developers from Java, .NET or other backgrounds; Freshers with basic programming knowledge.",
      },
      {
        question: "What is the duration of SAP ABAP on HANA?",
        answer: "The course runs for 4 Months with 110+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SAP ABAP on HANA?",
        answer: "Preparation for SAP Certified Associate – Back-End Developer (ABAP Cloud), plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SAP ABAP on HANA training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "sap-successfactors": {
    lessons: "75+ sessions",
    level: "Beginner to Advanced",
    overview: "Configure SAP SuccessFactors for Employee Central, Recruiting, Onboarding, Performance and Compensation through practical HR transformation scenarios. The programme is organised into 6 modules covering SuccessFactors Foundations, Employee Central, Recruiting, Onboarding, Performance & Goals, Compensation & Project.",
    syllabus: [
      {
        title: "SuccessFactors Foundations",
        topics: [
          "HR cloud concepts & SuccessFactors suite",
          "Provisioning & instance setup",
          "Role-based permissions",
        ],
      },
      {
        title: "Employee Central",
        topics: [
          "Foundation objects & corporate data model",
          "Employee data model & succession data model",
          "Workflows & business rules",
        ],
      },
      {
        title: "Recruiting",
        topics: [
          "Requisition & job application templates",
          "Candidate profile & career site",
          "Offer letters & interview scheduling",
        ],
      },
      {
        title: "Onboarding",
        topics: [
          "Onboarding process flows",
          "New hire tasks & document flow",
          "Integration with Employee Central",
        ],
      },
      {
        title: "Performance & Goals",
        topics: [
          "Goal plans & performance forms",
          "Route maps & rating scales",
          "Calibration & 360 reviews",
        ],
      },
      {
        title: "Compensation & Project",
        topics: [
          "Compensation plans & worksheets",
          "Reporting & People Analytics",
          "End-to-end HR implementation project",
        ],
      },
    ],
    projects: [
      "Employee Central setup for a multi-country company",
      "Recruiting-to-Onboarding flow with offer approvals",
      "Performance and goal management cycle configuration",
    ],
    roles: [
      "SAP SuccessFactors Consultant",
      "SAP HR Cloud Analyst",
      "Employee Central Consultant",
      "HRIS Specialist",
    ],
    tools: [
      "SAP SuccessFactors",
      "Provisioning",
      "Admin Center",
      "People Analytics",
    ],
    audience: "HR professionals, MBA (HR) and BBA graduates; SAP HCM consultants moving to cloud; Freshers interested in HR technology.",
    certification: "Preparation for SAP Certified Associate – SuccessFactors Employee Central, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join SAP SuccessFactors (HCM Cloud)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SAP SuccessFactors, Provisioning, Admin Center, People Analytics.",
      },
      {
        question: "Who can join SAP SuccessFactors (HCM Cloud) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: HR professionals, MBA (HR) and BBA graduates; SAP HCM consultants moving to cloud; Freshers interested in HR technology.",
      },
      {
        question: "What is the duration of SAP SuccessFactors (HCM Cloud)?",
        answer: "The course runs for 3 Months with 75+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SAP SuccessFactors (HCM Cloud)?",
        answer: "Preparation for SAP Certified Associate – SuccessFactors Employee Central, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SAP SuccessFactors (HCM Cloud) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "data-science": {
    lessons: "160+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn Python, SQL, statistics, visualisation and machine learning, then apply them in real-world projects that turn data into decisions. The programme is organised into 6 modules covering Python for Data Science, Statistics & Probability, SQL & Databases, Data Visualisation, Machine Learning, Capstone & Deployment.",
    syllabus: [
      {
        title: "Python for Data Science",
        topics: [
          "Python basics, functions & OOP",
          "NumPy & Pandas",
          "Data cleaning & wrangling",
        ],
      },
      {
        title: "Statistics & Probability",
        topics: [
          "Descriptive & inferential statistics",
          "Hypothesis testing",
          "Probability distributions",
        ],
      },
      {
        title: "SQL & Databases",
        topics: [
          "SQL queries, joins & subqueries",
          "Window functions",
          "Working with MySQL / PostgreSQL",
        ],
      },
      {
        title: "Data Visualisation",
        topics: [
          "Matplotlib & Seaborn",
          "Power BI dashboards",
          "Tableau storytelling",
        ],
      },
      {
        title: "Machine Learning",
        topics: [
          "Regression & classification",
          "Clustering & dimensionality reduction",
          "Model evaluation & tuning",
        ],
      },
      {
        title: "Capstone & Deployment",
        topics: [
          "Feature engineering",
          "Model deployment with Flask / Streamlit",
          "Industry capstone project",
        ],
      },
    ],
    projects: [
      "Customer churn prediction for a telecom company",
      "Sales forecasting dashboard for a retail chain",
      "Credit risk scoring model for a bank",
    ],
    roles: [
      "Data Scientist",
      "Data Analyst",
      "Machine Learning Engineer (Junior)",
      "Business Intelligence Analyst",
    ],
    tools: [
      "Python",
      "Jupyter",
      "Pandas",
      "Scikit-learn",
    ],
    audience: "Graduates in any discipline (engineering, science, commerce, maths); Working professionals moving into analytics or data roles; No prior coding experience required.",
    certification: "Palmgate Data Science certificate, plus guidance for Microsoft PL-300 (Power BI) certification.",
    faqs: [
      {
        question: "What are the requirements to join Data Science?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Python, Jupyter, Pandas, Scikit-learn.",
      },
      {
        question: "Who can join Data Science training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline (engineering, science, commerce, maths); Working professionals moving into analytics or data roles; No prior coding experience required.",
      },
      {
        question: "What is the duration of Data Science?",
        answer: "The course runs for 6 Months with 160+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Data Science?",
        answer: "Palmgate Data Science certificate, plus guidance for Microsoft PL-300 (Power BI) certification.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Data Science training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "ai-machine-learning": {
    lessons: "150+ sessions",
    level: "Intermediate to Advanced",
    overview: "Build machine learning, deep learning, NLP and computer vision skills, including model deployment and MLOps practices used in production. The programme is organised into 6 modules covering Python & Maths for AI, Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, MLOps & Capstone.",
    syllabus: [
      {
        title: "Python & Maths for AI",
        topics: [
          "Python, NumPy & Pandas refresher",
          "Linear algebra & calculus essentials",
          "Probability for ML",
        ],
      },
      {
        title: "Machine Learning",
        topics: [
          "Supervised & unsupervised learning",
          "Ensemble methods: Random Forest & XGBoost",
          "Model evaluation & tuning",
        ],
      },
      {
        title: "Deep Learning",
        topics: [
          "Neural networks & backpropagation",
          "TensorFlow & PyTorch",
          "CNNs, RNNs & Transformers",
        ],
      },
      {
        title: "Natural Language Processing",
        topics: [
          "Text processing & embeddings",
          "Sentiment analysis & classification",
          "Transformer models with Hugging Face",
        ],
      },
      {
        title: "Computer Vision",
        topics: [
          "Image classification",
          "Object detection with YOLO",
          "OpenCV fundamentals",
        ],
      },
      {
        title: "MLOps & Capstone",
        topics: [
          "Model deployment with FastAPI & Docker",
          "Experiment tracking with MLflow",
          "Industry AI capstone project",
        ],
      },
    ],
    projects: [
      "Face mask / helmet detection with computer vision",
      "Customer review sentiment analyser with Transformers",
      "Deployed ML prediction API with Docker",
    ],
    roles: [
      "AI Engineer",
      "Machine Learning Engineer",
      "NLP Engineer",
      "Computer Vision Engineer",
    ],
    tools: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
    ],
    audience: "B.E., B.Tech, M.Sc, MCA graduates; Developers and data analysts moving into AI; Basic Python knowledge recommended (a bridge module is included).",
    certification: "Palmgate AI & ML certificate, plus guidance for TensorFlow Developer and cloud AI certifications.",
    faqs: [
      {
        question: "What are the requirements to join Artificial Intelligence & Machine Learning?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Python, TensorFlow, PyTorch, Scikit-learn.",
      },
      {
        question: "Who can join Artificial Intelligence & Machine Learning training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, M.Sc, MCA graduates; Developers and data analysts moving into AI; Basic Python knowledge recommended (a bridge module is included).",
      },
      {
        question: "What is the duration of Artificial Intelligence & Machine Learning?",
        answer: "The course runs for 6 Months with 150+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Artificial Intelligence & Machine Learning?",
        answer: "Palmgate AI & ML certificate, plus guidance for TensorFlow Developer and cloud AI certifications.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Artificial Intelligence & Machine Learning training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "generative-ai": {
    lessons: "70+ sessions",
    level: "Beginner to Intermediate",
    overview: "Use generative AI tools professionally, write reliable prompts, and build chatbots, RAG applications and AI agents for business automation. The programme is organised into 6 modules covering Generative AI Foundations, Prompt Engineering, AI for Productivity, Building LLM Apps, RAG & AI Agents, Deployment & Capstone.",
    syllabus: [
      {
        title: "Generative AI Foundations",
        topics: [
          "How LLMs work",
          "ChatGPT, Gemini, Claude & open-source models",
          "Responsible & ethical AI",
        ],
      },
      {
        title: "Prompt Engineering",
        topics: [
          "Prompt patterns & techniques",
          "Few-shot & chain-of-thought prompting",
          "Prompts for writing, analysis & coding",
        ],
      },
      {
        title: "AI for Productivity",
        topics: [
          "AI for documents, Excel & presentations",
          "AI image & video generation",
          "Automating workflows with AI tools",
        ],
      },
      {
        title: "Building LLM Apps",
        topics: [
          "OpenAI & Gemini APIs with Python",
          "LangChain fundamentals",
          "Building chatbots",
        ],
      },
      {
        title: "RAG & AI Agents",
        topics: [
          "Embeddings & vector databases",
          "Retrieval-Augmented Generation (RAG)",
          "AI agents & tool calling",
        ],
      },
      {
        title: "Deployment & Capstone",
        topics: [
          "Deploying AI apps with Streamlit",
          "Cost, safety & evaluation",
          "Business AI capstone project",
        ],
      },
    ],
    projects: [
      "Company knowledge-base chatbot using RAG",
      "AI agent that automates email and report tasks",
      "AI content generator for marketing teams",
    ],
    roles: [
      "Generative AI Engineer",
      "Prompt Engineer",
      "AI Solutions Developer",
      "AI Automation Specialist",
    ],
    tools: [
      "ChatGPT",
      "Gemini",
      "Claude",
      "Python",
    ],
    audience: "Graduates and working professionals from any background; Developers who want to build LLM-powered apps; Marketers, analysts and managers who want to use AI at work.",
    certification: "Palmgate Generative AI certificate, plus guidance for cloud AI certifications (Azure AI / Google Cloud).",
    faqs: [
      {
        question: "What are the requirements to join Generative AI & Prompt Engineering?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using ChatGPT, Gemini, Claude, Python.",
      },
      {
        question: "Who can join Generative AI & Prompt Engineering training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates and working professionals from any background; Developers who want to build LLM-powered apps; Marketers, analysts and managers who want to use AI at work.",
      },
      {
        question: "What is the duration of Generative AI & Prompt Engineering?",
        answer: "The course runs for 3 Months with 70+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Generative AI & Prompt Engineering?",
        answer: "Palmgate Generative AI certificate, plus guidance for cloud AI certifications (Azure AI / Google Cloud).",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Generative AI & Prompt Engineering training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "data-analytics": {
    lessons: "80+ sessions",
    level: "Beginner to Intermediate",
    overview: "Master Advanced Excel, SQL and Power BI to clean, analyse and present business data through dashboards that support decisions. The programme is organised into 6 modules covering Advanced Excel, Excel Dashboards & Automation, SQL for Analysts, Power BI, Analytics Thinking, Python Basics & Capstone.",
    syllabus: [
      {
        title: "Advanced Excel",
        topics: [
          "Formulas, lookups & logical functions",
          "Pivot tables & pivot charts",
          "Data cleaning & Power Query",
        ],
      },
      {
        title: "Excel Dashboards & Automation",
        topics: [
          "Interactive dashboards",
          "Macros & VBA basics",
          "MIS reporting",
        ],
      },
      {
        title: "SQL for Analysts",
        topics: [
          "SELECT, filters & aggregations",
          "Joins, subqueries & CTEs",
          "Window functions for analysis",
        ],
      },
      {
        title: "Power BI",
        topics: [
          "Data modelling & relationships",
          "DAX measures & calculated columns",
          "Reports, dashboards & publishing",
        ],
      },
      {
        title: "Analytics Thinking",
        topics: [
          "Business KPIs & metrics",
          "Statistics for analysts",
          "Data storytelling",
        ],
      },
      {
        title: "Python Basics & Capstone",
        topics: [
          "Python & Pandas for analysis",
          "Automating reports",
          "End-to-end analytics capstone",
        ],
      },
    ],
    projects: [
      "Sales performance dashboard in Power BI",
      "HR attrition analysis with SQL and Excel",
      "E-commerce customer insights report",
    ],
    roles: [
      "Data Analyst",
      "MIS Analyst",
      "Power BI Developer",
      "Business Analyst",
    ],
    tools: [
      "Excel",
      "Power Query",
      "SQL",
      "Power BI",
    ],
    audience: "Graduates in any discipline, including non-IT backgrounds; MIS executives, accountants and operations professionals; No prior coding experience required.",
    certification: "Palmgate Data Analytics certificate, plus preparation for Microsoft PL-300 (Power BI Data Analyst).",
    faqs: [
      {
        question: "What are the requirements to join Data Analytics (Excel, SQL & Power BI)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Excel, Power Query, SQL, Power BI.",
      },
      {
        question: "Who can join Data Analytics (Excel, SQL & Power BI) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline, including non-IT backgrounds; MIS executives, accountants and operations professionals; No prior coding experience required.",
      },
      {
        question: "What is the duration of Data Analytics (Excel, SQL & Power BI)?",
        answer: "The course runs for 3 Months with 80+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Data Analytics (Excel, SQL & Power BI)?",
        answer: "Palmgate Data Analytics certificate, plus preparation for Microsoft PL-300 (Power BI Data Analyst).",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Data Analytics (Excel, SQL & Power BI) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "full-stack-development": {
    lessons: "180+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn front-end development with HTML, CSS, JavaScript, React and Next.js, plus Node.js, APIs, databases and deployment. The programme is organised into 6 modules covering Web Fundamentals, JavaScript, React & Next.js, Back-End with Node.js, Databases, DevOps & Capstone.",
    syllabus: [
      {
        title: "Web Fundamentals",
        topics: [
          "HTML5 & semantic markup",
          "CSS3, Flexbox & Grid",
          "Responsive design & Tailwind CSS",
        ],
      },
      {
        title: "JavaScript",
        topics: [
          "JavaScript fundamentals & ES6+",
          "DOM, events & async programming",
          "TypeScript basics",
        ],
      },
      {
        title: "React & Next.js",
        topics: [
          "Components, props & hooks",
          "Routing & state management",
          "Next.js for production apps",
        ],
      },
      {
        title: "Back-End with Node.js",
        topics: [
          "Node.js & Express",
          "REST APIs & authentication (JWT)",
          "File uploads & payments integration",
        ],
      },
      {
        title: "Databases",
        topics: [
          "MongoDB & Mongoose",
          "SQL with PostgreSQL / MySQL",
          "Data modelling",
        ],
      },
      {
        title: "DevOps & Capstone",
        topics: [
          "Git & GitHub",
          "Deploying on Vercel & AWS",
          "Full stack capstone project",
        ],
      },
    ],
    projects: [
      "E-commerce website with cart and payments",
      "Job portal with authentication and admin panel",
      "Real-time chat application",
    ],
    roles: [
      "Full Stack Developer",
      "Front-End Developer (React)",
      "Back-End Developer (Node.js)",
      "Web Developer",
    ],
    tools: [
      "VS Code",
      "HTML/CSS",
      "JavaScript",
      "React",
    ],
    audience: "B.E., B.Tech, BCA, MCA, B.Sc graduates; Career switchers from any background with a passion for coding; No prior coding experience required.",
    certification: "Palmgate Full Stack Development certificate with a verified project portfolio.",
    faqs: [
      {
        question: "What are the requirements to join Full Stack Development?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using VS Code, HTML/CSS, JavaScript, React.",
      },
      {
        question: "Who can join Full Stack Development training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, BCA, MCA, B.Sc graduates; Career switchers from any background with a passion for coding; No prior coding experience required.",
      },
      {
        question: "What is the duration of Full Stack Development?",
        answer: "The course runs for 6 Months with 180+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Full Stack Development?",
        answer: "Palmgate Full Stack Development certificate with a verified project portfolio.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Full Stack Development training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "software-testing": {
    lessons: "100+ sessions",
    level: "Beginner to Advanced",
    overview: "Cover manual testing, Selenium automation with Java, API testing and Agile tooling, with preparation for ISTQB certification. The programme is organised into 6 modules covering Manual Testing, Agile & Tools, Java for Testers, Selenium Automation, API & Database Testing, CI/CD & Project.",
    syllabus: [
      {
        title: "Manual Testing",
        topics: [
          "SDLC & STLC",
          "Test cases, test plans & test design techniques",
          "Defect life cycle",
        ],
      },
      {
        title: "Agile & Tools",
        topics: [
          "Agile & Scrum",
          "JIRA for test management",
          "Requirement analysis",
        ],
      },
      {
        title: "Java for Testers",
        topics: [
          "Java fundamentals & OOP",
          "Collections & exception handling",
          "Coding practice for automation",
        ],
      },
      {
        title: "Selenium Automation",
        topics: [
          "Selenium WebDriver",
          "TestNG & Page Object Model",
          "Framework design with Maven",
        ],
      },
      {
        title: "API & Database Testing",
        topics: [
          "Postman & REST API testing",
          "Rest Assured automation",
          "SQL for testers",
        ],
      },
      {
        title: "CI/CD & Project",
        topics: [
          "Git, Jenkins & CI integration",
          "Cucumber BDD",
          "Live testing project & ISTQB prep",
        ],
      },
    ],
    projects: [
      "Manual test suite for an e-commerce application",
      "Selenium automation framework with Page Object Model",
      "API automation suite for a banking app",
    ],
    roles: [
      "QA Engineer",
      "Automation Test Engineer",
      "Manual Tester",
      "API Test Engineer",
    ],
    tools: [
      "JIRA",
      "Selenium",
      "Java",
      "TestNG",
    ],
    audience: "Graduates in any discipline, including non-IT backgrounds; Career restarters and career switchers; No prior coding experience required.",
    certification: "Preparation for ISTQB Foundation Level, plus a Palmgate Software Testing certificate.",
    faqs: [
      {
        question: "What are the requirements to join Software Testing?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using JIRA, Selenium, Java, TestNG.",
      },
      {
        question: "Who can join Software Testing training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline, including non-IT backgrounds; Career restarters and career switchers; No prior coding experience required.",
      },
      {
        question: "What is the duration of Software Testing?",
        answer: "The course runs for 4 Months with 100+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Software Testing?",
        answer: "Preparation for ISTQB Foundation Level, plus a Palmgate Software Testing certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Software Testing training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "salesforce": {
    lessons: "95+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn Salesforce administration, automation and development with Apex and Lightning Web Components, and prepare for Salesforce certifications. The programme is organised into 6 modules covering Salesforce Fundamentals, Administration, Automation, Apex Programming, Lightning Web Components, Integration & Project.",
    syllabus: [
      {
        title: "Salesforce Fundamentals",
        topics: [
          "CRM concepts & Salesforce ecosystem",
          "Org setup & navigation",
          "Standard & custom objects",
        ],
      },
      {
        title: "Administration",
        topics: [
          "Users, profiles, roles & permission sets",
          "Security & sharing model",
          "Data import & management",
        ],
      },
      {
        title: "Automation",
        topics: [
          "Flows & approval processes",
          "Validation rules & formulas",
          "Reports & dashboards",
        ],
      },
      {
        title: "Apex Programming",
        topics: [
          "Apex classes & triggers",
          "SOQL & SOSL",
          "Test classes & governor limits",
        ],
      },
      {
        title: "Lightning Web Components",
        topics: [
          "LWC fundamentals",
          "Calling Apex from LWC",
          "Building custom UIs",
        ],
      },
      {
        title: "Integration & Project",
        topics: [
          "REST & SOAP integration",
          "Deployment & change sets",
          "End-to-end CRM project",
        ],
      },
    ],
    projects: [
      "Sales CRM for a real-estate company",
      "Support case management with automation",
      "Custom LWC dashboard with Apex integration",
    ],
    roles: [
      "Salesforce Administrator",
      "Salesforce Developer",
      "Salesforce Consultant",
      "CRM Analyst",
    ],
    tools: [
      "Salesforce",
      "Trailhead",
      "Apex",
      "LWC",
    ],
    audience: "Graduates in any discipline; Sales, support and CRM professionals; Developers who want to move into Salesforce.",
    certification: "Preparation for Salesforce Certified Administrator and Platform Developer I, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join Salesforce Admin & Developer?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Salesforce, Trailhead, Apex, LWC.",
      },
      {
        question: "Who can join Salesforce Admin & Developer training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline; Sales, support and CRM professionals; Developers who want to move into Salesforce.",
      },
      {
        question: "What is the duration of Salesforce Admin & Developer?",
        answer: "The course runs for 4 Months with 95+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Salesforce Admin & Developer?",
        answer: "Preparation for Salesforce Certified Administrator and Platform Developer I, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Salesforce Admin & Developer training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "mobile-app-development": {
    lessons: "100+ sessions",
    level: "Beginner to Advanced",
    overview: "Build Android and iOS apps from one Flutter codebase, covering Dart, UI, state management, Firebase, APIs and store publishing. The programme is organised into 6 modules covering Dart Programming, Flutter UI, State Management, APIs & Storage, Firebase, Publishing & Project.",
    syllabus: [
      {
        title: "Dart Programming",
        topics: [
          "Dart fundamentals",
          "OOP in Dart",
          "Async programming & futures",
        ],
      },
      {
        title: "Flutter UI",
        topics: [
          "Widgets & layouts",
          "Navigation & routing",
          "Responsive UI & animations",
        ],
      },
      {
        title: "State Management",
        topics: [
          "setState & Provider",
          "Riverpod / Bloc",
          "App architecture",
        ],
      },
      {
        title: "APIs & Storage",
        topics: [
          "REST APIs & JSON",
          "Local storage & SQLite",
          "Error handling",
        ],
      },
      {
        title: "Firebase",
        topics: [
          "Authentication",
          "Firestore database",
          "Push notifications",
        ],
      },
      {
        title: "Publishing & Project",
        topics: [
          "Testing & debugging",
          "Play Store & App Store publishing",
          "Capstone app project",
        ],
      },
    ],
    projects: [
      "Food delivery app with cart and payments",
      "Chat app with Firebase authentication",
      "Expense tracker published on Play Store",
    ],
    roles: [
      "Flutter Developer",
      "Mobile App Developer",
      "Android Developer",
      "Cross-Platform Developer",
    ],
    tools: [
      "Flutter",
      "Dart",
      "Android Studio",
      "VS Code",
    ],
    audience: "B.E., B.Tech, BCA, MCA, B.Sc graduates; Web developers moving into mobile; Beginners with basic programming interest.",
    certification: "Palmgate Mobile App Development certificate with published app portfolio.",
    faqs: [
      {
        question: "What are the requirements to join Mobile App Development (Flutter)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Flutter, Dart, Android Studio, VS Code.",
      },
      {
        question: "Who can join Mobile App Development (Flutter) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, BCA, MCA, B.Sc graduates; Web developers moving into mobile; Beginners with basic programming interest.",
      },
      {
        question: "What is the duration of Mobile App Development (Flutter)?",
        answer: "The course runs for 4 Months with 100+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Mobile App Development (Flutter)?",
        answer: "Palmgate Mobile App Development certificate with published app portfolio.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Mobile App Development (Flutter) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "cloud-computing": {
    lessons: "100+ sessions",
    level: "Beginner to Advanced",
    overview: "Work hands-on with AWS and Azure across compute, storage, networking, security and cost management, with certification preparation. The programme is organised into 6 modules covering Cloud & Linux Fundamentals, AWS Core Services, AWS Advanced, Microsoft Azure, Security & Cost, Certification & Project.",
    syllabus: [
      {
        title: "Cloud & Linux Fundamentals",
        topics: [
          "Cloud concepts & service models",
          "Linux administration basics",
          "Networking essentials",
        ],
      },
      {
        title: "AWS Core Services",
        topics: [
          "EC2, S3 & EBS",
          "VPC, subnets & security groups",
          "IAM & access management",
        ],
      },
      {
        title: "AWS Advanced",
        topics: [
          "RDS, DynamoDB & Lambda",
          "Load balancing & auto scaling",
          "CloudWatch & CloudFormation",
        ],
      },
      {
        title: "Microsoft Azure",
        topics: [
          "Azure VMs, storage & networking",
          "Azure Active Directory (Entra ID)",
          "Azure App Service & Functions",
        ],
      },
      {
        title: "Security & Cost",
        topics: [
          "Cloud security best practices",
          "Backup & disaster recovery",
          "Cost optimisation",
        ],
      },
      {
        title: "Certification & Project",
        topics: [
          "Architecting a 3-tier application",
          "Migration to cloud",
          "AWS & Azure certification prep",
        ],
      },
    ],
    projects: [
      "Highly available 3-tier web app on AWS",
      "Serverless application with AWS Lambda",
      "On-premise to Azure migration plan and setup",
    ],
    roles: [
      "Cloud Engineer",
      "AWS Solutions Architect (Associate)",
      "Azure Administrator",
      "Cloud Support Engineer",
    ],
    tools: [
      "AWS",
      "Microsoft Azure",
      "Linux",
      "Terraform",
    ],
    audience: "B.E., B.Tech, BCA, MCA, B.Sc graduates; System administrators, network engineers and support staff; Developers who want cloud skills.",
    certification: "Preparation for AWS Solutions Architect – Associate and Microsoft Azure Administrator (AZ-104).",
    faqs: [
      {
        question: "What are the requirements to join Cloud Computing (AWS & Azure)?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using AWS, Microsoft Azure, Linux, Terraform.",
      },
      {
        question: "Who can join Cloud Computing (AWS & Azure) training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, BCA, MCA, B.Sc graduates; System administrators, network engineers and support staff; Developers who want cloud skills.",
      },
      {
        question: "What is the duration of Cloud Computing (AWS & Azure)?",
        answer: "The course runs for 4 Months with 100+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Cloud Computing (AWS & Azure)?",
        answer: "Preparation for AWS Solutions Architect – Associate and Microsoft Azure Administrator (AZ-104).",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Cloud Computing (AWS & Azure) training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "devops": {
    lessons: "110+ sessions",
    level: "Intermediate to Advanced",
    overview: "Learn Linux, Git, CI/CD, Docker, Kubernetes, Terraform and monitoring by building delivery pipelines from development to release. The programme is organised into 6 modules covering Linux & Scripting, Version Control, CI/CD, Containers, Kubernetes, IaC, Monitoring & Project.",
    syllabus: [
      {
        title: "Linux & Scripting",
        topics: [
          "Linux administration",
          "Shell scripting",
          "Networking for DevOps",
        ],
      },
      {
        title: "Version Control",
        topics: [
          "Git branching & workflows",
          "GitHub & GitLab",
          "Code review practices",
        ],
      },
      {
        title: "CI/CD",
        topics: [
          "Jenkins pipelines",
          "GitHub Actions",
          "Build tools & artifact management",
        ],
      },
      {
        title: "Containers",
        topics: [
          "Docker images & containers",
          "Docker Compose",
          "Container registries",
        ],
      },
      {
        title: "Kubernetes",
        topics: [
          "Pods, deployments & services",
          "Helm charts",
          "Scaling & self-healing",
        ],
      },
      {
        title: "IaC, Monitoring & Project",
        topics: [
          "Terraform & Ansible",
          "Prometheus & Grafana",
          "End-to-end DevOps pipeline project",
        ],
      },
    ],
    projects: [
      "CI/CD pipeline for a microservices application",
      "Kubernetes deployment with Helm and auto scaling",
      "Infrastructure as code with Terraform on AWS",
    ],
    roles: [
      "DevOps Engineer",
      "Site Reliability Engineer (SRE)",
      "Build & Release Engineer",
      "Cloud DevOps Engineer",
    ],
    tools: [
      "Linux",
      "Git",
      "Jenkins",
      "Docker",
    ],
    audience: "B.E., B.Tech, BCA, MCA graduates; System admins, testers and developers; Basic Linux knowledge helpful (covered in the course).",
    certification: "Preparation for Certified Kubernetes Administrator (CKA) and AWS DevOps certifications.",
    faqs: [
      {
        question: "What are the requirements to join DevOps Engineering?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Linux, Git, Jenkins, Docker.",
      },
      {
        question: "Who can join DevOps Engineering training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, BCA, MCA graduates; System admins, testers and developers; Basic Linux knowledge helpful (covered in the course).",
      },
      {
        question: "What is the duration of DevOps Engineering?",
        answer: "The course runs for 4 Months with 110+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing DevOps Engineering?",
        answer: "Preparation for Certified Kubernetes Administrator (CKA) and AWS DevOps certifications.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "DevOps Engineering training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "cybersecurity": {
    lessons: "120+ sessions",
    level: "Beginner to Advanced",
    overview: "Study network security, security operations and ethical hacking concepts, and prepare for recognised security certifications. The programme is organised into 6 modules covering Security Foundations, Network Security, Ethical Hacking, Web Application Security, SOC & Incident Response, Cloud Security & Project.",
    syllabus: [
      {
        title: "Security Foundations",
        topics: [
          "Networking & OSI model",
          "Linux for security",
          "Security concepts & CIA triad",
        ],
      },
      {
        title: "Network Security",
        topics: [
          "Firewalls, IDS & IPS",
          "VPNs & secure protocols",
          "Wireshark packet analysis",
        ],
      },
      {
        title: "Ethical Hacking",
        topics: [
          "Reconnaissance & scanning",
          "System hacking & privilege escalation",
          "Malware & social engineering",
        ],
      },
      {
        title: "Web Application Security",
        topics: [
          "OWASP Top 10",
          "Burp Suite",
          "SQL injection & XSS labs",
        ],
      },
      {
        title: "SOC & Incident Response",
        topics: [
          "SIEM tools (Splunk)",
          "Log analysis & threat hunting",
          "Incident response process",
        ],
      },
      {
        title: "Cloud Security & Project",
        topics: [
          "Cloud security basics",
          "Compliance: ISO 27001 & GDPR",
          "Penetration testing project & report",
        ],
      },
    ],
    projects: [
      "Vulnerability assessment of a web application",
      "Network penetration test with a professional report",
      "SOC monitoring and incident response simulation",
    ],
    roles: [
      "Cybersecurity Analyst",
      "Ethical Hacker / Penetration Tester",
      "SOC Analyst",
      "Security Engineer",
    ],
    tools: [
      "Kali Linux",
      "Nmap",
      "Wireshark",
      "Metasploit",
    ],
    audience: "B.E., B.Tech, BCA, MCA, B.Sc graduates; Network and system administrators; IT professionals moving into security.",
    certification: "Preparation for CEH (Certified Ethical Hacker) and CompTIA Security+.",
    faqs: [
      {
        question: "What are the requirements to join Cybersecurity & Ethical Hacking?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Kali Linux, Nmap, Wireshark, Metasploit.",
      },
      {
        question: "Who can join Cybersecurity & Ethical Hacking training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E., B.Tech, BCA, MCA, B.Sc graduates; Network and system administrators; IT professionals moving into security.",
      },
      {
        question: "What is the duration of Cybersecurity & Ethical Hacking?",
        answer: "The course runs for 5 Months with 120+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Cybersecurity & Ethical Hacking?",
        answer: "Preparation for CEH (Certified Ethical Hacker) and CompTIA Security+.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Cybersecurity & Ethical Hacking training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "digital-marketing": {
    lessons: "90+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn SEO, Google Ads, social media, content, email and analytics, and use AI tools to plan and run measurable campaigns. The programme is organised into 6 modules covering Marketing Foundations, Search Engine Optimisation, Google Ads, Social Media Marketing, Content, Email & AI, Analytics & Live Project.",
    syllabus: [
      {
        title: "Marketing Foundations",
        topics: [
          "Digital marketing landscape",
          "Buyer personas & funnels",
          "Website basics with WordPress",
        ],
      },
      {
        title: "Search Engine Optimisation",
        topics: [
          "Keyword research",
          "On-page & technical SEO",
          "Link building & local SEO",
        ],
      },
      {
        title: "Google Ads",
        topics: [
          "Search, display & YouTube ads",
          "Bidding & conversion tracking",
          "Performance Max campaigns",
        ],
      },
      {
        title: "Social Media Marketing",
        topics: [
          "Instagram, Facebook & LinkedIn strategy",
          "Meta Ads Manager",
          "Content calendars & reels",
        ],
      },
      {
        title: "Content, Email & AI",
        topics: [
          "Content marketing & copywriting",
          "Email marketing & automation",
          "AI tools for marketers",
        ],
      },
      {
        title: "Analytics & Live Project",
        topics: [
          "Google Analytics 4 & Tag Manager",
          "Reporting & ROI",
          "Live campaign project",
        ],
      },
    ],
    projects: [
      "Live Google Ads lead-generation campaign",
      "SEO audit and ranking plan for a real business",
      "Instagram growth campaign with Meta Ads",
    ],
    roles: [
      "Digital Marketing Executive",
      "SEO Specialist",
      "Performance Marketer",
      "Social Media Manager",
    ],
    tools: [
      "Google Ads",
      "Meta Ads Manager",
      "Google Analytics 4",
      "Search Console",
    ],
    audience: "Graduates in any discipline; Business owners, freelancers and entrepreneurs; Sales and marketing professionals.",
    certification: "Preparation for Google Ads and Google Analytics certifications, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join Digital Marketing?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Google Ads, Meta Ads Manager, Google Analytics 4, Search Console.",
      },
      {
        question: "Who can join Digital Marketing training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Graduates in any discipline; Business owners, freelancers and entrepreneurs; Sales and marketing professionals.",
      },
      {
        question: "What is the duration of Digital Marketing?",
        answer: "The course runs for 3 Months with 90+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Digital Marketing?",
        answer: "Preparation for Google Ads and Google Analytics certifications, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Digital Marketing training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "autocad-mechanical": {
    lessons: "50+ sessions",
    level: "Beginner to Intermediate",
    overview: "Master AutoCAD for mechanical drafting, from basic sketching to manufacturing drawings with layers, dimensions, blocks and detailing. The programme is organised into 5 modules covering AutoCAD Essentials, Mechanical Drafting, Detailing & Blocks, Plotting & Standards, Project Work.",
    syllabus: [
      {
        title: "AutoCAD Essentials",
        topics: [
          "Interface & coordinate systems",
          "Draw & modify commands",
          "Layers, colours & linetypes",
        ],
      },
      {
        title: "Mechanical Drafting",
        topics: [
          "Orthographic projections",
          "Sectional views",
          "Dimensioning standards",
        ],
      },
      {
        title: "Detailing & Blocks",
        topics: [
          "Blocks, attributes & templates",
          "Title blocks & borders",
          "Isometric drawings",
        ],
      },
      {
        title: "Plotting & Standards",
        topics: [
          "Layouts & viewports",
          "Plot styles",
          "ISO / ASME drawing practices",
        ],
      },
      {
        title: "Project Work",
        topics: [
          "Machine component drawings",
          "Assembly detailing",
          "Portfolio drawings",
        ],
      },
    ],
    projects: [
      "Complete machine part detailing set",
      "Assembly drawing with BOM",
      "Isometric presentation drawing",
    ],
    roles: [
      "CAD Draughtsman",
      "AutoCAD Designer",
      "Junior Design Engineer",
      "Detailing Engineer",
    ],
    tools: [
      "AutoCAD",
      "PDF plotters",
      "Excel",
    ],
    audience: "Diploma / B.E. Mechanical, Automobile or Production Engineering; ITI draughtsmen and CAD beginners; Working professionals who need AutoCAD for shop-floor drawings.",
    certification: "Preparation for Autodesk Certified User / Professional (AutoCAD), plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join AutoCAD?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using AutoCAD, PDF plotters, Excel.",
      },
      {
        question: "Who can join AutoCAD training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Diploma / B.E. Mechanical, Automobile or Production Engineering; ITI draughtsmen and CAD beginners; Working professionals who need AutoCAD for shop-floor drawings.",
      },
      {
        question: "What is the duration of AutoCAD?",
        answer: "The course runs for 2 Months with 50+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing AutoCAD?",
        answer: "Preparation for Autodesk Certified User / Professional (AutoCAD), plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "AutoCAD training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "solidworks": {
    lessons: "70+ sessions",
    level: "Beginner to Advanced",
    overview: "Build parts, assemblies and drawings in SolidWorks, including sheet metal, surfacing and product design projects. The programme is organised into 5 modules covering Sketch & Part Modelling, Assemblies, Drawings, Sheet Metal & Weldments, Surfacing & Project.",
    syllabus: [
      {
        title: "Sketch & Part Modelling",
        topics: [
          "2D sketches & relations",
          "Extrude, revolve, sweep & loft",
          "Patterns, equations & configurations",
        ],
      },
      {
        title: "Assemblies",
        topics: [
          "Mates & advanced mates",
          "Exploded views",
          "Interference detection",
        ],
      },
      {
        title: "Drawings",
        topics: [
          "Drawing views & annotations",
          "GD&T basics on drawings",
          "BOM & balloons",
        ],
      },
      {
        title: "Sheet Metal & Weldments",
        topics: [
          "Sheet metal features",
          "Flat patterns",
          "Weldment structures",
        ],
      },
      {
        title: "Surfacing & Project",
        topics: [
          "Surface modelling basics",
          "Product design project",
          "Portfolio & interview prep",
        ],
      },
    ],
    projects: [
      "Consumer product assembly with drawings",
      "Sheet metal enclosure design",
      "Machine frame weldment project",
    ],
    roles: [
      "SolidWorks Design Engineer",
      "Product Design Engineer",
      "CAD Engineer",
      "Mechanical Design Engineer",
    ],
    tools: [
      "SolidWorks",
      "SolidWorks eDrawings",
      "DraftSight",
    ],
    audience: "Diploma / B.E. Mechanical, Automobile or Mechatronics; CAD professionals upgrading from 2D; Freshers aiming for design engineer roles.",
    certification: "Preparation for CSWA / CSWP, plus a Palmgate SolidWorks certificate.",
    faqs: [
      {
        question: "What are the requirements to join SolidWorks?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SolidWorks, SolidWorks eDrawings, DraftSight.",
      },
      {
        question: "Who can join SolidWorks training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Diploma / B.E. Mechanical, Automobile or Mechatronics; CAD professionals upgrading from 2D; Freshers aiming for design engineer roles.",
      },
      {
        question: "What is the duration of SolidWorks?",
        answer: "The course runs for 3 Months with 70+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SolidWorks?",
        answer: "Preparation for CSWA / CSWP, plus a Palmgate SolidWorks certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SolidWorks training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "creo": {
    lessons: "70+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn parametric modelling, assemblies, drawings and sheet metal in PTC Creo for product development work. The programme is organised into 5 modules covering Creo Fundamentals, Advanced Parts, Assemblies & Drawings, Sheet Metal & Surfacing, Project.",
    syllabus: [
      {
        title: "Creo Fundamentals",
        topics: [
          "Sketcher & constraints",
          "Extrude, revolve & blend",
          "Datums & references",
        ],
      },
      {
        title: "Advanced Parts",
        topics: [
          "Sweeps, helical sweeps",
          "Patterns & family tables",
          "Relations & parameters",
        ],
      },
      {
        title: "Assemblies & Drawings",
        topics: [
          "Assembly constraints",
          "Exploded views",
          "Detailed drawings",
        ],
      },
      {
        title: "Sheet Metal & Surfacing",
        topics: [
          "Sheet metal walls & forms",
          "Style & Freestyle surfaces",
          "Boundary blends",
        ],
      },
      {
        title: "Project",
        topics: [
          "Product assembly project",
          "Drawing package",
          "Interview preparation",
        ],
      },
    ],
    projects: [
      "Parametric product family design",
      "Sheet metal chassis project",
      "Surfaced consumer product",
    ],
    roles: [
      "Creo Design Engineer",
      "CAD Engineer",
      "Product Development Engineer",
      "Mechanical Designer",
    ],
    tools: [
      "Creo Parametric",
      "Creo View",
    ],
    audience: "Mechanical / Automobile / Production graduates; Design engineers moving to Creo; Diploma holders seeking CAD careers.",
    certification: "Palmgate Creo certificate with project portfolio.",
    faqs: [
      {
        question: "What are the requirements to join Creo?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Creo Parametric, Creo View.",
      },
      {
        question: "Who can join Creo training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Automobile / Production graduates; Design engineers moving to Creo; Diploma holders seeking CAD careers.",
      },
      {
        question: "What is the duration of Creo?",
        answer: "The course runs for 3 Months with 70+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Creo?",
        answer: "Palmgate Creo certificate with project portfolio.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Creo training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "catia": {
    lessons: "75+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn CATIA sketcher, part and assembly design, Generative Shape Design and drawing practices used in automotive and aerospace. The programme is organised into 5 modules covering Sketcher & Part Design, Assembly Design, Drafting, Generative Shape Design, Automotive Project.",
    syllabus: [
      {
        title: "Sketcher & Part Design",
        topics: [
          "Sketcher tools",
          "Pad, pocket, shaft & rib",
          "Boolean operations",
        ],
      },
      {
        title: "Assembly Design",
        topics: [
          "Product structure",
          "Constraints",
          "Clash analysis",
        ],
      },
      {
        title: "Drafting",
        topics: [
          "Views & projections",
          "Dimensions & annotations",
          "Bill of materials",
        ],
      },
      {
        title: "Generative Shape Design",
        topics: [
          "Wireframe & surfaces",
          "Multi-section surfaces",
          "Surface quality checks",
        ],
      },
      {
        title: "Automotive Project",
        topics: [
          "Body / BIW component",
          "Assembly with drawings",
          "Portfolio review",
        ],
      },
    ],
    projects: [
      "Automotive bracket and assembly",
      "Surface modelling of a body panel",
      "Complete drawing package",
    ],
    roles: [
      "CATIA Design Engineer",
      "Automotive CAD Engineer",
      "Surface Designer",
      "BIW Design Engineer",
    ],
    tools: [
      "CATIA V5",
      "DMU Navigator",
    ],
    audience: "B.E. / Diploma Mechanical or Automobile; Design engineers targeting automotive OEMs; CAD professionals switching to CATIA.",
    certification: "Palmgate CATIA certificate with automotive project portfolio.",
    faqs: [
      {
        question: "What are the requirements to join CATIA?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using CATIA V5, DMU Navigator.",
      },
      {
        question: "Who can join CATIA training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E. / Diploma Mechanical or Automobile; Design engineers targeting automotive OEMs; CAD professionals switching to CATIA.",
      },
      {
        question: "What is the duration of CATIA?",
        answer: "The course runs for 3 Months with 75+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing CATIA?",
        answer: "Palmgate CATIA certificate with automotive project portfolio.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "CATIA training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "nx-cad": {
    lessons: "70+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn Siemens NX part modelling, assemblies, drafting and synchronous design techniques used in industrial CAD environments. The programme is organised into 5 modules covering NX Interface & Sketching, Part Modelling, Assemblies, Drafting & PMI, Project.",
    syllabus: [
      {
        title: "NX Interface & Sketching",
        topics: [
          "NX environment",
          "Sketch constraints",
          "Feature modelling",
        ],
      },
      {
        title: "Part Modelling",
        topics: [
          "Extrude, revolve, sweep",
          "Synchronous modelling",
          "Expressions",
        ],
      },
      {
        title: "Assemblies",
        topics: [
          "Assembly constraints",
          "Arrangements",
          "Clearance analysis",
        ],
      },
      {
        title: "Drafting & PMI",
        topics: [
          "Drawing views",
          "Dimensions & PMI",
          "Templates",
        ],
      },
      {
        title: "Project",
        topics: [
          "Complete product model",
          "Drawing set",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "Parametric machine component design",
      "Multi-part product assembly",
      "Manufacturing drawing package",
    ],
    roles: [
      "NX CAD Engineer",
      "Siemens NX Designer",
      "Mechanical Design Engineer",
      "CAD Modeller",
    ],
    tools: [
      "Siemens NX",
      "Teamcenter basics",
    ],
    audience: "Mechanical / Automobile / Production graduates; CAD engineers upgrading to NX; Freshers targeting Siemens NX roles.",
    certification: "Palmgate NX CAD certificate.",
    faqs: [
      {
        question: "What are the requirements to join NX CAD?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Siemens NX, Teamcenter basics.",
      },
      {
        question: "Who can join NX CAD training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Automobile / Production graduates; CAD engineers upgrading to NX; Freshers targeting Siemens NX roles.",
      },
      {
        question: "What is the duration of NX CAD?",
        answer: "The course runs for 3 Months with 70+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing NX CAD?",
        answer: "Palmgate NX CAD certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "NX CAD training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "mastercam": {
    lessons: "55+ sessions",
    level: "Beginner to Intermediate",
    overview: "Learn mill and lathe programming, toolpath verification and G-code generation for CNC and manufacturing work. The programme is organised into 5 modules covering MasterCAM Basics, Mill Toolpaths, Lathe, Verification & Code, Project.",
    syllabus: [
      {
        title: "MasterCAM Basics",
        topics: [
          "Interface & machine groups",
          "Stock & tool setup",
          "Geometry creation",
        ],
      },
      {
        title: "Mill Toolpaths",
        topics: [
          "Contour, pocket & drill",
          "Surface rough & finish",
          "High-speed toolpaths",
        ],
      },
      {
        title: "Lathe",
        topics: [
          "Turning & facing",
          "Grooving & threading",
          "C-axis basics",
        ],
      },
      {
        title: "Verification & Code",
        topics: [
          "Backplot & Verify",
          "Post processing",
          "Shop floor docs",
        ],
      },
      {
        title: "Project",
        topics: [
          "Complete mill job",
          "Lathe component",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "3-axis milling job with fixture",
      "Lathe component with threading",
      "Production toolpath optimisation",
    ],
    roles: [
      "MasterCAM Programmer",
      "CNC Programmer",
      "CAM Engineer",
      "Manufacturing Programmer",
    ],
    tools: [
      "MasterCAM",
      "CNC simulator",
    ],
    audience: "Mechanical / Production diploma or degree holders; CNC operators upgrading to CAM; ITI machinists and programming aspirants.",
    certification: "Palmgate MasterCAM certificate.",
    faqs: [
      {
        question: "What are the requirements to join MasterCAM?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using MasterCAM, CNC simulator.",
      },
      {
        question: "Who can join MasterCAM training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Production diploma or degree holders; CNC operators upgrading to CAM; ITI machinists and programming aspirants.",
      },
      {
        question: "What is the duration of MasterCAM?",
        answer: "The course runs for 2 Months with 55+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing MasterCAM?",
        answer: "Palmgate MasterCAM certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "MasterCAM training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "solidworks-cam": {
    lessons: "50+ sessions",
    level: "Intermediate",
    overview: "Program CNC machining from SolidWorks models, covering feature-based machining, toolpaths and post processing. The programme is organised into 5 modules covering CAM Setup, Milling Strategies, Turning, Posts & Simulation, Project.",
    syllabus: [
      {
        title: "CAM Setup",
        topics: [
          "Machine & stock definition",
          "Coordinate systems",
          "Tool crib",
        ],
      },
      {
        title: "Milling Strategies",
        topics: [
          "2.5D feature machining",
          "3D roughing & finishing",
          "Hole making",
        ],
      },
      {
        title: "Turning",
        topics: [
          "Lathe setup",
          "Turning operations",
          "Live tooling basics",
        ],
      },
      {
        title: "Posts & Simulation",
        topics: [
          "Toolpath simulation",
          "Post processors",
          "NC output",
        ],
      },
      {
        title: "Project",
        topics: [
          "End-to-end CAM job",
          "Drawing-to-code workflow",
          "Portfolio",
        ],
      },
    ],
    projects: [
      "Milled housing from SolidWorks model",
      "Turned shaft program",
      "Combined mill-turn sample job",
    ],
    roles: [
      "SolidWorks CAM Engineer",
      "CNC Programmer",
      "Manufacturing CAD/CAM Engineer",
    ],
    tools: [
      "SolidWorks",
      "SolidWorks CAM",
    ],
    audience: "SolidWorks users and mechanical graduates; CAM beginners with CAD background; Design engineers supporting manufacturing.",
    certification: "Palmgate SolidWorks CAM certificate.",
    faqs: [
      {
        question: "What are the requirements to join SolidWorks CAM?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SolidWorks, SolidWorks CAM.",
      },
      {
        question: "Who can join SolidWorks CAM training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: SolidWorks users and mechanical graduates; CAM beginners with CAD background; Design engineers supporting manufacturing.",
      },
      {
        question: "What is the duration of SolidWorks CAM?",
        answer: "The course runs for 2 Months with 50+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SolidWorks CAM?",
        answer: "Palmgate SolidWorks CAM certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SolidWorks CAM training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "fusion-360": {
    lessons: "55+ sessions",
    level: "Beginner to Intermediate",
    overview: "Use Autodesk Fusion 360 for CAD, CAM, simulation and cloud collaboration on product design projects. The programme is organised into 5 modules covering Sketch & Model, Assemblies & Drawings, CAM, Simulation & Generative, Project.",
    syllabus: [
      {
        title: "Sketch & Model",
        topics: [
          "Parametric sketches",
          "Extrude, revolve, loft",
          "Timeline & parameters",
        ],
      },
      {
        title: "Assemblies & Drawings",
        topics: [
          "Joints & motion",
          "Drawings & annotations",
          "Renderings",
        ],
      },
      {
        title: "CAM",
        topics: [
          "Setup & tooling",
          "2D/3D toolpaths",
          "Post processing",
        ],
      },
      {
        title: "Simulation & Generative",
        topics: [
          "Static stress basics",
          "Generative design intro",
          "Design alternatives",
        ],
      },
      {
        title: "Project",
        topics: [
          "Product design + CAM",
          "Cloud share & review",
          "Portfolio",
        ],
      },
    ],
    projects: [
      "Consumer product from sketch to CAM",
      "Assembly with motion study",
      "Generative bracket redesign",
    ],
    roles: [
      "Fusion 360 Designer",
      "Product Design Engineer",
      "CAD/CAM Engineer",
      "Prototype Engineer",
    ],
    tools: [
      "Fusion 360",
      "Autodesk Viewer",
    ],
    audience: "Mechanical / Mechatronics students and graduates; Makers, startups and product designers; CAD beginners seeking an all-in-one tool.",
    certification: "Preparation for Autodesk Fusion 360 certification, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join Fusion 360?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Fusion 360, Autodesk Viewer.",
      },
      {
        question: "Who can join Fusion 360 training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Mechatronics students and graduates; Makers, startups and product designers; CAD beginners seeking an all-in-one tool.",
      },
      {
        question: "What is the duration of Fusion 360?",
        answer: "The course runs for 2 Months with 55+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Fusion 360?",
        answer: "Preparation for Autodesk Fusion 360 certification, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Fusion 360 training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "wiring-harness-creo": {
    lessons: "45+ sessions",
    level: "Intermediate",
    overview: "Design wiring harnesses in Creo Cabling, including connectors, routing and flattened drawings for automotive and industrial electrical work. The programme is organised into 5 modules covering Harness Fundamentals, Creo Cabling, Logical & Physical, Documentation, Project.",
    syllabus: [
      {
        title: "Harness Fundamentals",
        topics: [
          "Wire harness concepts",
          "Connectors & terminals",
          "Spec-driven design",
        ],
      },
      {
        title: "Creo Cabling",
        topics: [
          "Harness part creation",
          "Wire & cable routing",
          "Bundles & branches",
        ],
      },
      {
        title: "Logical & Physical",
        topics: [
          "Logical references",
          "Length reports",
          "Flattened harness",
        ],
      },
      {
        title: "Documentation",
        topics: [
          "Harness drawings",
          "Nailboard layouts",
          "BOM & reports",
        ],
      },
      {
        title: "Project",
        topics: [
          "Automotive harness project",
          "Drawing package",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "Door / cockpit wiring harness model",
      "Flattened nailboard drawing",
      "Harness BOM and length report",
    ],
    roles: [
      "Wiring Harness Design Engineer",
      "Creo Cabling Engineer",
      "Electrical CAD Engineer",
      "Harness Detailer",
    ],
    tools: [
      "Creo Parametric",
      "Creo Cabling & Harness",
    ],
    audience: "Mechanical / Automobile / Electrical graduates; Creo users moving into cabling; Harness design and electrical CAD aspirants.",
    certification: "Palmgate Wiring Harness Using Creo certificate.",
    faqs: [
      {
        question: "What are the requirements to join Wiring Harness Using Creo?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Creo Parametric, Creo Cabling & Harness.",
      },
      {
        question: "Who can join Wiring Harness Using Creo training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Automobile / Electrical graduates; Creo users moving into cabling; Harness design and electrical CAD aspirants.",
      },
      {
        question: "What is the duration of Wiring Harness Using Creo?",
        answer: "The course runs for 2 Months with 45+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Wiring Harness Using Creo?",
        answer: "Palmgate Wiring Harness Using Creo certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Wiring Harness Using Creo training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "gd-and-t": {
    lessons: "30+ sessions",
    level: "Beginner to Intermediate",
    overview: "Learn geometric dimensioning and tolerancing so you can read and apply industry drawings for design, manufacturing and quality. The programme is organised into 5 modules covering GD&T Basics, Datums, Form & Orientation, Location & Profile, Application.",
    syllabus: [
      {
        title: "GD&T Basics",
        topics: [
          "Why GD&T vs coordinate tolerancing",
          "Symbols overview",
          "Feature control frames",
        ],
      },
      {
        title: "Datums",
        topics: [
          "Datum reference frames",
          "Datum targets",
          "Degrees of freedom",
        ],
      },
      {
        title: "Form & Orientation",
        topics: [
          "Flatness, straightness, cylindricity",
          "Parallelism, perpendicularity",
          "Angularity",
        ],
      },
      {
        title: "Location & Profile",
        topics: [
          "Position tolerance",
          "Concentricity & symmetry",
          "Profile of a surface",
        ],
      },
      {
        title: "Application",
        topics: [
          "Drawing exercises",
          "Inspection planning",
          "Interview Q&A",
        ],
      },
    ],
    projects: [
      "Annotate a part with full GD&T",
      "Interpret a production drawing package",
      "Basic tolerance stack-up exercise",
    ],
    roles: [
      "Design Engineer",
      "Quality Engineer",
      "Manufacturing Engineer",
      "Drawing Checker",
    ],
    tools: [
      "Engineering drawings",
      "Tolerance stack-up worksheets",
    ],
    audience: "Mechanical / Production / Automobile graduates; Design, quality and manufacturing engineers; Inspectors and draughtsmen.",
    certification: "Palmgate GD&T certificate.",
    faqs: [
      {
        question: "What are the requirements to join GD&T?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Engineering drawings, Tolerance stack-up worksheets.",
      },
      {
        question: "Who can join GD&T training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Production / Automobile graduates; Design, quality and manufacturing engineers; Inspectors and draughtsmen.",
      },
      {
        question: "What is the duration of GD&T?",
        answer: "The course runs for 1 Month with 30+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing GD&T?",
        answer: "Palmgate GD&T certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "GD&T training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "reverse-engineering": {
    lessons: "45+ sessions",
    level: "Intermediate",
    overview: "Recreate CAD models from physical parts through scanning, mesh cleanup, reconstruction and redesign for manufacturing. The programme is organised into 5 modules covering RE Fundamentals, Scanning & Meshes, CAD Reconstruction, Inspection & Redesign, Project.",
    syllabus: [
      {
        title: "RE Fundamentals",
        topics: [
          "When to reverse engineer",
          "Scan vs CMM",
          "Accuracy & datums",
        ],
      },
      {
        title: "Scanning & Meshes",
        topics: [
          "Point cloud capture basics",
          "Mesh cleanup",
          "Alignment",
        ],
      },
      {
        title: "CAD Reconstruction",
        topics: [
          "Surface fitting",
          "Solid modelling from scans",
          "Parametric rebuild",
        ],
      },
      {
        title: "Inspection & Redesign",
        topics: [
          "Deviation analysis",
          "Design improvements",
          "Manufacturing prep",
        ],
      },
      {
        title: "Project",
        topics: [
          "Scan-to-CAD part",
          "Comparison report",
          "Portfolio",
        ],
      },
    ],
    projects: [
      "Reconstruct a mechanical casting",
      "Scan-to-CAD plastic cover",
      "Deviation inspection report",
    ],
    roles: [
      "Reverse Engineering Engineer",
      "CAD Reconstruction Specialist",
      "Product Design Engineer",
      "Metrology Engineer",
    ],
    tools: [
      "SolidWorks / Creo / Fusion 360",
      "Mesh / scan software",
    ],
    audience: "Mechanical / Automobile / Production graduates; CAD designers and product engineers; Quality and tooling professionals.",
    certification: "Palmgate Reverse Engineering certificate.",
    faqs: [
      {
        question: "What are the requirements to join Reverse Engineering?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SolidWorks / Creo / Fusion 360, Mesh / scan software.",
      },
      {
        question: "Who can join Reverse Engineering training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Mechanical / Automobile / Production graduates; CAD designers and product engineers; Quality and tooling professionals.",
      },
      {
        question: "What is the duration of Reverse Engineering?",
        answer: "The course runs for 2 Months with 45+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Reverse Engineering?",
        answer: "Palmgate Reverse Engineering certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Reverse Engineering training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "ansys": {
    lessons: "70+ sessions",
    level: "Intermediate to Advanced",
    overview: "Learn FEA and introductory CFD in ANSYS, including geometry preparation, meshing, boundary conditions and result interpretation. The programme is organised into 5 modules covering FEA Fundamentals, Structural Analysis, Thermal & Combined, Meshing & CFD Intro, Project.",
    syllabus: [
      {
        title: "FEA Fundamentals",
        topics: [
          "Stress, strain & failure theories",
          "ANSYS Workbench UI",
          "Units & materials",
        ],
      },
      {
        title: "Structural Analysis",
        topics: [
          "Static structural",
          "Modal analysis",
          "Contacts & joints",
        ],
      },
      {
        title: "Thermal & Combined",
        topics: [
          "Steady-state thermal",
          "Thermal stress",
          "Basic transient intro",
        ],
      },
      {
        title: "Meshing & CFD Intro",
        topics: [
          "Mesh controls & quality",
          "Fluent / CFD basics",
          "Post-processing",
        ],
      },
      {
        title: "Project",
        topics: [
          "Component structural study",
          "Report writing",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "Bracket / chassis structural analysis",
      "Thermal stress on a housing",
      "Simple CFD duct / valve study",
    ],
    roles: [
      "CAE Engineer",
      "FEA Analyst",
      "Simulation Engineer",
      "Structural Analyst",
    ],
    tools: [
      "ANSYS Workbench",
      "Mechanical",
      "Fluent (intro)",
    ],
    audience: "B.E. Mechanical, Automobile, Aerospace or Civil; Design engineers moving into CAE; M.Tech / analysis aspirants.",
    certification: "Palmgate ANSYS certificate with analysis reports.",
    faqs: [
      {
        question: "What are the requirements to join ANSYS?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using ANSYS Workbench, Mechanical, Fluent (intro).",
      },
      {
        question: "Who can join ANSYS training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E. Mechanical, Automobile, Aerospace or Civil; Design engineers moving into CAE; M.Tech / analysis aspirants.",
      },
      {
        question: "What is the duration of ANSYS?",
        answer: "The course runs for 3 Months with 70+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing ANSYS?",
        answer: "Palmgate ANSYS certificate with analysis reports.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "ANSYS training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "autocad-civil": {
    lessons: "50+ sessions",
    level: "Beginner to Intermediate",
    overview: "Learn AutoCAD for civil and architectural drafting, including plans, sections, elevations and working drawings for site and approval. The programme is organised into 5 modules covering AutoCAD Basics, Building Drafting, Civil Details, Layouts & Plotting, Project.",
    syllabus: [
      {
        title: "AutoCAD Basics",
        topics: [
          "Draw & modify tools",
          "Layers & annotations",
          "Units & templates",
        ],
      },
      {
        title: "Building Drafting",
        topics: [
          "Floor plans",
          "Sections & elevations",
          "Door / window schedules",
        ],
      },
      {
        title: "Civil Details",
        topics: [
          "Staircase & toilet details",
          "Column layout",
          "Centre-line plans",
        ],
      },
      {
        title: "Layouts & Plotting",
        topics: [
          "Layouts & scales",
          "Title blocks",
          "Plotting to PDF",
        ],
      },
      {
        title: "Project",
        topics: [
          "Residential plan set",
          "Working drawings",
          "Portfolio",
        ],
      },
    ],
    projects: [
      "G+1 residential plan set",
      "Detailing sheet for staircase",
      "Municipal submission drawings",
    ],
    roles: [
      "Civil CAD Draughtsman",
      "AutoCAD Civil Drafter",
      "Junior Architect Assistant",
      "Site Drawing Engineer",
    ],
    tools: [
      "AutoCAD",
      "PDF tools",
    ],
    audience: "Diploma / B.E. Civil Engineering; Architecture and interior students; Site engineers and draughtsmen.",
    certification: "Preparation for Autodesk AutoCAD certification, plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join AutoCAD?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using AutoCAD, PDF tools.",
      },
      {
        question: "Who can join AutoCAD training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Diploma / B.E. Civil Engineering; Architecture and interior students; Site engineers and draughtsmen.",
      },
      {
        question: "What is the duration of AutoCAD?",
        answer: "The course runs for 2 Months with 50+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing AutoCAD?",
        answer: "Preparation for Autodesk AutoCAD certification, plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "AutoCAD training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "revit": {
    lessons: "75+ sessions",
    level: "Beginner to Advanced",
    overview: "Build BIM models in Autodesk Revit, covering architecture, structure, sheets, schedules and coordinated building documentation. The programme is organised into 5 modules covering Revit Basics, Architecture Modelling, Structure Basics, Documentation, Project.",
    syllabus: [
      {
        title: "Revit Basics",
        topics: [
          "BIM concepts",
          "Levels & grids",
          "Project browser",
        ],
      },
      {
        title: "Architecture Modelling",
        topics: [
          "Walls, floors, roofs",
          "Doors, windows & components",
          "Stairs & railings",
        ],
      },
      {
        title: "Structure Basics",
        topics: [
          "Columns, beams & foundations",
          "Structural views",
          "Reinforcement intro",
        ],
      },
      {
        title: "Documentation",
        topics: [
          "Views & sheets",
          "Tags & schedules",
          "Printing & exporting",
        ],
      },
      {
        title: "Project",
        topics: [
          "Complete building model",
          "Drawing sheets",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "Residential BIM model with sheets",
      "Structural framing model",
      "Door / window schedule package",
    ],
    roles: [
      "Revit Modeller",
      "BIM Engineer",
      "Revit Architect / Structure Modeller",
      "BIM Draughtsman",
    ],
    tools: [
      "Revit",
      "Navisworks Freedom",
      "AutoCAD",
    ],
    audience: "B.E. / Diploma Civil or Architecture; AutoCAD users moving to BIM; Draughtsmen and site engineers.",
    certification: "Preparation for Autodesk Certified Professional (Revit), plus a Palmgate course completion certificate.",
    faqs: [
      {
        question: "What are the requirements to join Revit?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Revit, Navisworks Freedom, AutoCAD.",
      },
      {
        question: "Who can join Revit training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E. / Diploma Civil or Architecture; AutoCAD users moving to BIM; Draughtsmen and site engineers.",
      },
      {
        question: "What is the duration of Revit?",
        answer: "The course runs for 3 Months with 75+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Revit?",
        answer: "Preparation for Autodesk Certified Professional (Revit), plus a Palmgate course completion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Revit training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "sketchup": {
    lessons: "40+ sessions",
    level: "Beginner to Intermediate",
    overview: "Create 3D models for architecture and interiors, including components, materials, scenes and presentation-ready concepts. The programme is organised into 5 modules covering SketchUp Essentials, Building Modelling, Interiors & Materials, Presentation, Project.",
    syllabus: [
      {
        title: "SketchUp Essentials",
        topics: [
          "Push-pull modelling",
          "Groups & components",
          "Inference system",
        ],
      },
      {
        title: "Building Modelling",
        topics: [
          "Floor plans to 3D",
          "Roofs & openings",
          "Site & terrain basics",
        ],
      },
      {
        title: "Interiors & Materials",
        topics: [
          "Furniture components",
          "Materials & textures",
          "Styles",
        ],
      },
      {
        title: "Presentation",
        topics: [
          "Scenes & animation",
          "LayOut basics",
          "Exports",
        ],
      },
      {
        title: "Project",
        topics: [
          "Villa / apartment model",
          "Interior scene",
          "Portfolio",
        ],
      },
    ],
    projects: [
      "Residential exterior model",
      "Living room interior scene",
      "Client presentation with LayOut",
    ],
    roles: [
      "SketchUp Modeller",
      "3D Visualiser",
      "Architectural Assistant",
      "Interior 3D Artist",
    ],
    tools: [
      "SketchUp",
      "LayOut",
      "Extension Warehouse",
    ],
    audience: "Civil, architecture and interior students; Designers needing quick 3D concepts; Anyone starting in architectural visualisation.",
    certification: "Palmgate SketchUp certificate.",
    faqs: [
      {
        question: "What are the requirements to join SketchUp?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using SketchUp, LayOut, Extension Warehouse.",
      },
      {
        question: "Who can join SketchUp training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Civil, architecture and interior students; Designers needing quick 3D concepts; Anyone starting in architectural visualisation.",
      },
      {
        question: "What is the duration of SketchUp?",
        answer: "The course runs for 1.5 Months with 40+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing SketchUp?",
        answer: "Palmgate SketchUp certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "SketchUp training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "staad-pro": {
    lessons: "55+ sessions",
    level: "Intermediate",
    overview: "Analyse and design structures in STAAD Pro, covering modelling, load cases, steel and RCC design, and analysis reports. The programme is organised into 5 modules covering Modelling, Analysis, Concrete Design, Steel Design, Project.",
    syllabus: [
      {
        title: "Modelling",
        topics: [
          "Geometry & properties",
          "Supports & releases",
          "Load definitions",
        ],
      },
      {
        title: "Analysis",
        topics: [
          "Dead, live, wind & seismic",
          "Load combinations",
          "Result interpretation",
        ],
      },
      {
        title: "Concrete Design",
        topics: [
          "IS 456 design",
          "Beams, columns & slabs",
          "Design briefs",
        ],
      },
      {
        title: "Steel Design",
        topics: [
          "IS 800 design",
          "Members & connections intro",
          "Optimisation basics",
        ],
      },
      {
        title: "Project",
        topics: [
          "Building frame analysis",
          "Design report",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "G+3 RCC building analysis",
      "Steel shed design",
      "Seismic load case study",
    ],
    roles: [
      "Structural Design Engineer",
      "STAAD Pro Engineer",
      "Junior Structural Analyst",
      "Design Consultant",
    ],
    tools: [
      "STAAD Pro",
      "Excel",
    ],
    audience: "B.E. / M.E. Civil or Structural Engineering; Site engineers moving to design offices; Freshers aiming for structural design roles.",
    certification: "Palmgate STAAD Pro certificate.",
    faqs: [
      {
        question: "What are the requirements to join STAAD Pro?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using STAAD Pro, Excel.",
      },
      {
        question: "Who can join STAAD Pro training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E. / M.E. Civil or Structural Engineering; Site engineers moving to design offices; Freshers aiming for structural design roles.",
      },
      {
        question: "What is the duration of STAAD Pro?",
        answer: "The course runs for 2 Months with 55+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing STAAD Pro?",
        answer: "Palmgate STAAD Pro certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "STAAD Pro training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "tekla": {
    lessons: "65+ sessions",
    level: "Beginner to Advanced",
    overview: "Learn Tekla Structures for steel detailing, connections, numbering and fabrication drawings used by detailing offices and fabricators. The programme is organised into 5 modules covering Tekla Basics, Steel Modelling, Connections, Drawings & Reports, Project.",
    syllabus: [
      {
        title: "Tekla Basics",
        topics: [
          "Interface & grids",
          "Parts & assemblies",
          "Views & planes",
        ],
      },
      {
        title: "Steel Modelling",
        topics: [
          "Beams, columns & plates",
          "Bolts & welds",
          "Custom components intro",
        ],
      },
      {
        title: "Connections",
        topics: [
          "System connections",
          "Moment & shear connections",
          "Clash checks",
        ],
      },
      {
        title: "Drawings & Reports",
        topics: [
          "GA drawings",
          "Assembly & single-part drawings",
          "Reports & NC files",
        ],
      },
      {
        title: "Project",
        topics: [
          "Industrial shed model",
          "Full drawing set",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "Industrial steel building model",
      "Connection detailing package",
      "Fabrication drawing set",
    ],
    roles: [
      "Tekla Detailer",
      "Steel Detailing Engineer",
      "BIM Steel Modeller",
      "Fabrication Draughtsman",
    ],
    tools: [
      "Tekla Structures",
      "Trimble Connect basics",
    ],
    audience: "Civil / Mechanical diploma or degree holders; Steel detailers and draughtsmen; BIM professionals focusing on steel.",
    certification: "Palmgate Tekla Structures certificate.",
    faqs: [
      {
        question: "What are the requirements to join Tekla?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Tekla Structures, Trimble Connect basics.",
      },
      {
        question: "Who can join Tekla training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Civil / Mechanical diploma or degree holders; Steel detailers and draughtsmen; BIM professionals focusing on steel.",
      },
      {
        question: "What is the duration of Tekla?",
        answer: "The course runs for 3 Months with 65+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Tekla?",
        answer: "Palmgate Tekla Structures certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Tekla training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "etabs": {
    lessons: "55+ sessions",
    level: "Intermediate",
    overview: "Model and analyse multi-storey buildings in ETABS, including load patterns, seismic analysis and RCC design workflows. The programme is organised into 5 modules covering ETABS Modelling, Loads, Analysis, Design, Project.",
    syllabus: [
      {
        title: "ETABS Modelling",
        topics: [
          "Grids, storeys & templates",
          "Beams, columns, slabs & walls",
          "Meshing & diaphragms",
        ],
      },
      {
        title: "Loads",
        topics: [
          "Dead & live loads",
          "Wind loads",
          "Seismic as per IS 1893",
        ],
      },
      {
        title: "Analysis",
        topics: [
          "Load combinations",
          "Drift & P-delta",
          "Result review",
        ],
      },
      {
        title: "Design",
        topics: [
          "IS 456 concrete design",
          "Shear walls",
          "Design reports",
        ],
      },
      {
        title: "Project",
        topics: [
          "Multi-storey building",
          "Design summary",
          "Interview prep",
        ],
      },
    ],
    projects: [
      "G+5 residential building analysis",
      "Seismic design case study",
      "Shear wall building model",
    ],
    roles: [
      "ETABS Design Engineer",
      "Structural Engineer",
      "Building Design Engineer",
      "Junior Structural Consultant",
    ],
    tools: [
      "ETABS",
      "Excel",
      "SAFE (intro)",
    ],
    audience: "B.E. / M.E. Civil or Structural Engineering; STAAD users expanding to ETABS; Design office aspirants.",
    certification: "Palmgate ETABS certificate.",
    faqs: [
      {
        question: "What are the requirements to join ETABS?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using ETABS, Excel, SAFE (intro).",
      },
      {
        question: "Who can join ETABS training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: B.E. / M.E. Civil or Structural Engineering; STAAD users expanding to ETABS; Design office aspirants.",
      },
      {
        question: "What is the duration of ETABS?",
        answer: "The course runs for 2 Months with 55+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing ETABS?",
        answer: "Palmgate ETABS certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "ETABS training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "lumion": {
    lessons: "30+ sessions",
    level: "Beginner to Intermediate",
    overview: "Create architectural visualisations in Lumion with materials, lighting, stills and walkthroughs for client presentations. The programme is organised into 5 modules covering Lumion Basics, Materials & Lighting, Effects, Output, Project.",
    syllabus: [
      {
        title: "Lumion Basics",
        topics: [
          "Importing models",
          "Scene setup",
          "Objects library",
        ],
      },
      {
        title: "Materials & Lighting",
        topics: [
          "Material editing",
          "Sun & real skies",
          "Omni / spot lights",
        ],
      },
      {
        title: "Effects",
        topics: [
          "Photo & movie effects",
          "Weather & landscape",
          "People & vehicles",
        ],
      },
      {
        title: "Output",
        topics: [
          "Still rendering",
          "Walkthrough videos",
          "Export settings",
        ],
      },
      {
        title: "Project",
        topics: [
          "Villa exterior renders",
          "Interior scene",
          "Client walkthrough",
        ],
      },
    ],
    projects: [
      "Residential exterior photo set",
      "Interior living room render",
      "30-second project walkthrough",
    ],
    roles: [
      "Architectural Visualiser",
      "Lumion Artist",
      "3D Rendering Artist",
      "Presentation Designer",
    ],
    tools: [
      "Lumion",
      "SketchUp / Revit imports",
    ],
    audience: "Architecture, civil and interior students; 3D modellers needing faster rendering; Visualisation artists.",
    certification: "Palmgate Lumion certificate.",
    faqs: [
      {
        question: "What are the requirements to join Lumion?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using Lumion, SketchUp / Revit imports.",
      },
      {
        question: "Who can join Lumion training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Architecture, civil and interior students; 3D modellers needing faster rendering; Visualisation artists.",
      },
      {
        question: "What is the duration of Lumion?",
        answer: "The course runs for 1 Month with 30+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing Lumion?",
        answer: "Palmgate Lumion certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "Lumion training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "3ds-max": {
    lessons: "50+ sessions",
    level: "Beginner to Intermediate",
    overview: "Learn 3ds Max for architecture and interiors, covering modelling, materials, lighting and camera setups for visualisation. The programme is organised into 5 modules covering 3ds Max Basics, Architectural Modelling, Materials & Lighting, Cameras & Output, Project.",
    syllabus: [
      {
        title: "3ds Max Basics",
        topics: [
          "Interface & navigation",
          "Primitive & editable poly",
          "Transforms & modifiers",
        ],
      },
      {
        title: "Architectural Modelling",
        topics: [
          "Walls, floors & openings",
          "Furniture modelling",
          "Import workflows",
        ],
      },
      {
        title: "Materials & Lighting",
        topics: [
          "Material Editor",
          "Photometric lights",
          "Daylight systems",
        ],
      },
      {
        title: "Cameras & Output",
        topics: [
          "Camera setup",
          "Animation basics",
          "Render setup",
        ],
      },
      {
        title: "Project",
        topics: [
          "Interior scene",
          "Exterior building",
          "Portfolio renders",
        ],
      },
    ],
    projects: [
      "Apartment interior model",
      "Building exterior scene",
      "Furniture product model",
    ],
    roles: [
      "3ds Max Artist",
      "Architectural Visualiser",
      "Interior 3D Artist",
      "Modelling Artist",
    ],
    tools: [
      "3ds Max",
      "V-Ray / Arnold (intro)",
      "Photoshop",
    ],
    audience: "Architecture, civil and interior graduates; SketchUp users upgrading to 3ds Max; Aspiring 3D visualisation artists.",
    certification: "Palmgate 3ds Max certificate.",
    faqs: [
      {
        question: "What are the requirements to join 3ds Max?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using 3ds Max, V-Ray / Arnold (intro), Photoshop.",
      },
      {
        question: "Who can join 3ds Max training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: Architecture, civil and interior graduates; SketchUp users upgrading to 3ds Max; Aspiring 3D visualisation artists.",
      },
      {
        question: "What is the duration of 3ds Max?",
        answer: "The course runs for 2 Months with 50+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing 3ds Max?",
        answer: "Palmgate 3ds Max certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "3ds Max training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
  "v-ray": {
    lessons: "30+ sessions",
    level: "Intermediate",
    overview: "Produce photoreal architectural renders with V-Ray, covering materials, lighting, global illumination and render settings. The programme is organised into 5 modules covering V-Ray Setup, Materials, Lighting, GI & Cameras, Project.",
    syllabus: [
      {
        title: "V-Ray Setup",
        topics: [
          "V-Ray renderer settings",
          "Image sampler",
          "Colour mapping",
        ],
      },
      {
        title: "Materials",
        topics: [
          "V-Ray materials",
          "Reflections & refraction",
          "Textures & maps",
        ],
      },
      {
        title: "Lighting",
        topics: [
          "V-Ray sun & sky",
          "Dome & HDRI",
          "Artificial lights",
        ],
      },
      {
        title: "GI & Cameras",
        topics: [
          "Brute force & irradiance",
          "V-Ray physical camera",
          "Denoiser",
        ],
      },
      {
        title: "Project",
        topics: [
          "Photoreal interior",
          "Exterior daylight render",
          "Post-production tips",
        ],
      },
    ],
    projects: [
      "Photoreal living room render",
      "Exterior villa at golden hour",
      "Product / material study sheet",
    ],
    roles: [
      "V-Ray Artist",
      "Architectural Renderer",
      "Visualisation Specialist",
      "3D Lighting Artist",
    ],
    tools: [
      "V-Ray",
      "3ds Max / SketchUp",
      "Photoshop",
    ],
    audience: "3ds Max or SketchUp users; Architecture and interior visualisers; Artists seeking photoreal output.",
    certification: "Palmgate V-Ray certificate.",
    faqs: [
      {
        question: "What are the requirements to join V-Ray?",
        answer: "No prior experience is required for most learners. A basic understanding of computers and a willingness to learn are enough. The course starts from the fundamentals and builds up to practical projects using V-Ray, 3ds Max / SketchUp, Photoshop.",
      },
      {
        question: "Who can join V-Ray training?",
        answer: "Fresh graduates, career switchers and working professionals can join. It is especially suited for: 3ds Max or SketchUp users; Architecture and interior visualisers; Artists seeking photoreal output.",
      },
      {
        question: "What is the duration of V-Ray?",
        answer: "The course runs for 1 Month with 30+ sessions. Contact our team for the current batch schedule.",
      },
      {
        question: "Will I receive a certificate after completing V-Ray?",
        answer: "Palmgate V-Ray certificate.",
      },
      {
        question: "Are classroom and online batches available?",
        answer: "V-Ray training is available as classroom training and as live online training. Contact our team for weekday, weekend and fast-track batch availability.",
      },
    ],
  },
};

export function getCourseDetail(courseId: string) {
  return courseDetails[courseId];
}

