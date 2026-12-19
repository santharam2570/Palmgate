export type Course = {
  id: string;
  name: string;
  summary: string;
  details: string[];
  duration: string;
};

export type CourseCategory = {
  id: string;
  title: string;
  intro: string;
  courses: Course[];
};

export const courseCategories: CourseCategory[] = [
  {
    id: "sap",
    title: "SAP",
    intro: "Functional and technical SAP S/4HANA programmes for finance, procurement, sales, development and HR.",
    courses: [
      {
        id: "sap-fico",
        name: "SAP FICO (S/4HANA Finance)",
        summary:
          "Configure SAP Financial Accounting and Controlling on S/4HANA, from core finance processes through period-end close and an end-to-end implementation project.",
        details: [
          "GL, AP, AR & Asset Accounting on S/4HANA",
          "Controlling, product costing & CO-PA",
          "End-to-end implementation project",
        ],
        duration: "3 Months",
      },
      {
        id: "sap-mm",
        name: "SAP MM (Materials Management)",
        summary:
          "Master procurement and inventory on S/4HANA, including the procure-to-pay cycle, valuation and integration with Finance and Sales.",
        details: ["Complete Procure-to-Pay cycle", "Inventory management & valuation", "MM–FI & MM–SD integration"],
        duration: "3 Months",
      },
      {
        id: "sap-sd",
        name: "SAP SD (Sales & Distribution)",
        summary:
          "Configure the order-to-cash cycle on S/4HANA, covering sales orders, pricing, delivery, billing and credit management.",
        details: [
          "Complete Order-to-Cash cycle",
          "Pricing, billing & credit management",
          "Intercompany & third-party sales",
        ],
        duration: "3 Months",
      },
      {
        id: "sap-abap",
        name: "SAP ABAP on HANA",
        summary:
          "Build and extend SAP with classic ABAP and ABAP on HANA, including reports, forms, CDS views, OData and Fiori applications.",
        details: ["Reports, ALV, Smart & Adobe Forms", "CDS Views, AMDP & code pushdown", "RAP, OData & Fiori apps"],
        duration: "4 Months",
      },
      {
        id: "sap-successfactors",
        name: "SAP SuccessFactors (HCM Cloud)",
        summary:
          "Configure SAP SuccessFactors for Employee Central, Recruiting, Onboarding, Performance and Compensation through practical HR transformation scenarios.",
        details: [
          "Employee Central & data models",
          "Recruiting, Onboarding & Performance",
          "Live HR transformation project",
        ],
        duration: "3 Months",
      },
    ],
  },
  {
    id: "data-ai",
    title: "Data & AI",
    intro: "Data science, analytics, machine learning and generative AI programmes for practical business and technical roles.",
    courses: [
      {
        id: "data-science",
        name: "Data Science",
        summary:
          "Learn Python, SQL, statistics, visualisation and machine learning, then apply them in real-world projects that turn data into decisions.",
        details: [
          "Python, SQL & applied statistics",
          "Power BI & Tableau storytelling",
          "End-to-end machine learning projects",
        ],
        duration: "6 Months",
      },
      {
        id: "ai-machine-learning",
        name: "Artificial Intelligence & Machine Learning",
        summary:
          "Build machine learning, deep learning, NLP and computer vision skills, including model deployment and MLOps practices used in production.",
        details: [
          "Machine learning & deep learning",
          "NLP, Transformers & computer vision",
          "Model deployment & MLOps",
        ],
        duration: "6 Months",
      },
      {
        id: "generative-ai",
        name: "Generative AI & Prompt Engineering",
        summary:
          "Use generative AI tools professionally, write reliable prompts, and build chatbots, RAG applications and AI agents for business automation.",
        details: [
          "Prompt engineering for ChatGPT & Gemini",
          "LLM apps with RAG & AI agents",
          "AI automation for real business tasks",
        ],
        duration: "3 Months",
      },
      {
        id: "data-analytics",
        name: "Data Analytics (Excel, SQL & Power BI)",
        summary:
          "Master Advanced Excel, SQL and Power BI to clean, analyse and present business data through dashboards that support decisions.",
        details: [
          "Advanced Excel, Power Query & SQL",
          "Interactive Power BI dashboards & DAX",
          "Real business case studies",
        ],
        duration: "3 Months",
      },
    ],
  },
  {
    id: "software",
    title: "Software",
    intro: "Full stack, testing, Salesforce and mobile application programmes for software careers.",
    courses: [
      {
        id: "full-stack-development",
        name: "Full Stack Development",
        summary:
          "Learn front-end development with HTML, CSS, JavaScript, React and Next.js, plus Node.js, APIs, databases and deployment.",
        details: [
          "HTML, CSS, JavaScript, React & Next.js",
          "Node.js, REST APIs & databases",
          "Deploy production-ready web apps",
        ],
        duration: "6 Months",
      },
      {
        id: "software-testing",
        name: "Software Testing",
        summary:
          "Cover manual testing, Selenium automation with Java, API testing and Agile tooling, with preparation for ISTQB certification.",
        details: ["Manual testing & ISTQB preparation", "Selenium automation with Java", "API testing, JIRA & CI/CD"],
        duration: "4 Months",
      },
      {
        id: "salesforce",
        name: "Salesforce Admin & Developer",
        summary:
          "Learn Salesforce administration, automation and development with Apex and Lightning Web Components, and prepare for Salesforce certifications.",
        details: [
          "Salesforce admin, security & Flows",
          "Apex & Lightning Web Components",
          "Admin & PD1 certification prep",
        ],
        duration: "4 Months",
      },
      {
        id: "mobile-app-development",
        name: "Mobile App Development (Flutter)",
        summary:
          "Build Android and iOS apps from one Flutter codebase, covering Dart, UI, state management, Firebase, APIs and store publishing.",
        details: ["Dart & Flutter from scratch", "One codebase for Android & iOS", "Firebase & Play Store publishing"],
        duration: "4 Months",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    intro: "Cloud computing, DevOps and cybersecurity programmes for cloud-native and security roles.",
    courses: [
      {
        id: "cloud-computing",
        name: "Cloud Computing (AWS & Azure)",
        summary:
          "Work hands-on with AWS and Azure across compute, storage, networking, security and cost management, with certification preparation.",
        details: [
          "Hands-on AWS & Azure core services",
          "Networking, IAM, security & cost control",
          "AWS & Azure certification prep",
        ],
        duration: "4 Months",
      },
      {
        id: "devops",
        name: "DevOps Engineering",
        summary:
          "Learn Linux, Git, CI/CD, Docker, Kubernetes, Terraform and monitoring by building delivery pipelines from development to release.",
        details: ["Linux, Git & CI/CD pipelines", "Docker, Kubernetes & Helm", "Terraform, Ansible & monitoring"],
        duration: "4 Months",
      },
      {
        id: "cybersecurity",
        name: "Cybersecurity & Ethical Hacking",
        summary:
          "Study network security, security operations and ethical hacking concepts, and prepare for recognised security certifications.",
        details: [
          "Network security & SOC operations",
          "Ethical hacking & penetration testing",
          "CEH & CompTIA Security+ prep",
        ],
        duration: "5 Months",
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    intro: "Digital marketing training covering search, ads, social media, analytics and AI tools.",
    courses: [
      {
        id: "digital-marketing",
        name: "Digital Marketing",
        summary:
          "Learn SEO, Google Ads, social media, content, email and analytics, and use AI tools to plan and run measurable campaigns.",
        details: [
          "SEO, Google Ads & performance marketing",
          "Social media strategy & Meta Ads",
          "AI marketing tools & live campaigns",
        ],
        duration: "3 Months",
      },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical",
    intro: "Mechanical CAD, CAM, GD&T, reverse engineering and simulation programmes used in design and manufacturing.",
    courses: [
      {
        id: "autocad-mechanical",
        name: "AutoCAD",
        summary:
          "Master AutoCAD for mechanical drafting, from basic sketching to manufacturing drawings with layers, dimensions, blocks and detailing.",
        details: ["2D drafting & mechanical detailing", "Orthographic & isometric drawings", "Industry drawing standards"],
        duration: "2 Months",
      },
      {
        id: "solidworks",
        name: "SolidWorks",
        summary:
          "Build parts, assemblies and drawings in SolidWorks, including sheet metal, surfacing and product design projects.",
        details: ["Part, assembly & drawing modules", "Sheet metal, weldments & surfacing", "Real product design projects"],
        duration: "3 Months",
      },
      {
        id: "creo",
        name: "Creo",
        summary:
          "Learn parametric modelling, assemblies, drawings and sheet metal in PTC Creo for product development work.",
        details: ["Parametric part & assembly design", "Surfacing, sheet metal & drawings", "Creo for product development"],
        duration: "3 Months",
      },
      {
        id: "catia",
        name: "CATIA",
        summary:
          "Learn CATIA sketcher, part and assembly design, Generative Shape Design and drawing practices used in automotive and aerospace.",
        details: [
          "Sketcher, Part & Assembly Design",
          "Surface & Generative Shape Design",
          "Automotive & aerospace workflows",
        ],
        duration: "3 Months",
      },
      {
        id: "nx-cad",
        name: "NX CAD",
        summary:
          "Learn Siemens NX part modelling, assemblies, drafting and synchronous design techniques used in industrial CAD environments.",
        details: ["Siemens NX part & assembly modelling", "Drafting & PMI", "Synchronous & parametric design"],
        duration: "3 Months",
      },
      {
        id: "mastercam",
        name: "MasterCAM",
        summary:
          "Learn mill and lathe programming, toolpath verification and G-code generation for CNC and manufacturing work.",
        details: ["Mill, lathe & multi-axis toolpaths", "Stock setup & verification", "G-code for CNC machines"],
        duration: "2 Months",
      },
      {
        id: "solidworks-cam",
        name: "SolidWorks CAM",
        summary:
          "Program CNC machining from SolidWorks models, covering feature-based machining, toolpaths and post processing.",
        details: ["CAM from SolidWorks models", "Milling & turning strategies", "Tool libraries & post processing"],
        duration: "2 Months",
      },
      {
        id: "fusion-360",
        name: "Fusion 360",
        summary:
          "Use Autodesk Fusion 360 for CAD, CAM, simulation and cloud collaboration on product design projects.",
        details: ["CAD modelling & assemblies", "CAM, simulation & generative design", "Cloud collaboration workflows"],
        duration: "2 Months",
      },
      {
        id: "wiring-harness-creo",
        name: "Wiring Harness Using Creo",
        summary:
          "Design wiring harnesses in Creo Cabling, including connectors, routing and flattened drawings for automotive and industrial electrical work.",
        details: [
          "Creo Cabling & Harness Design",
          "Wire, cable & connector routing",
          "Automotive electrical harness projects",
        ],
        duration: "2 Months",
      },
      {
        id: "gd-and-t",
        name: "GD&T",
        summary:
          "Learn geometric dimensioning and tolerancing so you can read and apply industry drawings for design, manufacturing and quality.",
        details: [
          "ASME Y14.5 / ISO GPS fundamentals",
          "Datums, tolerances & feature control",
          "Drawing interpretation for manufacturing",
        ],
        duration: "1 Month",
      },
      {
        id: "reverse-engineering",
        name: "Reverse Engineering",
        summary:
          "Recreate CAD models from physical parts through scanning, mesh cleanup, reconstruction and redesign for manufacturing.",
        details: [
          "3D scanning & point cloud workflows",
          "CAD reconstruction from physical parts",
          "Inspection & redesign projects",
        ],
        duration: "2 Months",
      },
      {
        id: "ansys",
        name: "ANSYS",
        summary:
          "Learn FEA and introductory CFD in ANSYS, including geometry preparation, meshing, boundary conditions and result interpretation.",
        details: [
          "Structural, thermal & modal analysis",
          "Meshing, BCs & result interpretation",
          "CFD & FEA project work",
        ],
        duration: "3 Months",
      },
    ],
  },
  {
    id: "civil",
    title: "Civil",
    intro: "Civil drafting, BIM, structural analysis and visualisation programmes used on live construction projects.",
    courses: [
      {
        id: "autocad-civil",
        name: "AutoCAD",
        summary:
          "Learn AutoCAD for civil and architectural drafting, including plans, sections, elevations and working drawings for site and approval.",
        details: [
          "Civil & architectural 2D drafting",
          "Plans, sections & elevations",
          "Working drawings for site & approval",
        ],
        duration: "2 Months",
      },
      {
        id: "revit",
        name: "Revit",
        summary:
          "Build BIM models in Autodesk Revit, covering architecture, structure, sheets, schedules and coordinated building documentation.",
        details: ["Revit Architecture & Structure", "BIM modelling & documentation", "Schedules, sheets & family basics"],
        duration: "3 Months",
      },
      {
        id: "sketchup",
        name: "SketchUp",
        summary:
          "Create 3D models for architecture and interiors, including components, materials, scenes and presentation-ready concepts.",
        details: [
          "3D modelling for buildings & interiors",
          "Components, scenes & layouts",
          "Presentation-ready concept models",
        ],
        duration: "1.5 Months",
      },
      {
        id: "staad-pro",
        name: "STAAD Pro",
        summary:
          "Analyse and design structures in STAAD Pro, covering modelling, load cases, steel and RCC design, and analysis reports.",
        details: [
          "Structural modelling & load analysis",
          "Steel & RCC design as per IS codes",
          "Result interpretation & reports",
        ],
        duration: "2 Months",
      },
      {
        id: "tekla",
        name: "Tekla",
        summary:
          "Learn Tekla Structures for steel detailing, connections, numbering and fabrication drawings used by detailing offices and fabricators.",
        details: [
          "Tekla Structures steel detailing",
          "Connections, GA & fabrication drawings",
          "BIM for structural steel projects",
        ],
        duration: "3 Months",
      },
      {
        id: "etabs",
        name: "ETABS",
        summary:
          "Model and analyse multi-storey buildings in ETABS, including load patterns, seismic analysis and RCC design workflows.",
        details: [
          "Multi-storey building modelling",
          "Seismic & wind load analysis",
          "RCC design as per IS 456 / IS 1893",
        ],
        duration: "2 Months",
      },
      {
        id: "lumion",
        name: "Lumion",
        summary:
          "Create architectural visualisations in Lumion with materials, lighting, stills and walkthroughs for client presentations.",
        details: [
          "Photorealistic architectural rendering",
          "Materials, lighting & effects",
          "Walkthroughs & stills for clients",
        ],
        duration: "1 Month",
      },
      {
        id: "3ds-max",
        name: "3ds Max",
        summary:
          "Learn 3ds Max for architecture and interiors, covering modelling, materials, lighting and camera setups for visualisation.",
        details: ["3D modelling for architecture", "Materials, lighting & cameras", "Interior & exterior visualisation"],
        duration: "2 Months",
      },
      {
        id: "v-ray",
        name: "V-Ray",
        summary:
          "Produce photoreal architectural renders with V-Ray, covering materials, lighting, global illumination and render settings.",
        details: ["V-Ray for 3ds Max / SketchUp", "Lighting, materials & GI setups", "Photoreal architectural renders"],
        duration: "1 Month",
      },
    ],
  },
];

export function courseImage(courseId: string) {
  return `/images/courses/${courseId}.jpg`;
}

export const allCourses = courseCategories.flatMap((category) =>
  category.courses.map((course) => ({ ...course, categoryId: category.id, categoryTitle: category.title })),
);

export function getCourse(courseId: string) {
  return allCourses.find((course) => course.id === courseId);
}

export const totalCourses = allCourses.length;
export const courseCategoryCount = courseCategories.length;
