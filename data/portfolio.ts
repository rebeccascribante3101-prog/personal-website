export const portfolio = {
  name: "Rebecca Scribante",
  role: "Engineering & sustainable innovation",
  introduction:
    "I’m Rebecca. I explore how mathematics, simulation and creative thinking can contribute to a more sustainable world.",
  specialties: ["Thermal modelling & CFD", "Battery systems", "Renewable energy"],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  about: {
    title: "What drives me",
    lead: "Understanding the world. Then finding a better way.",
    paragraphs: [
      "I’m eager to challenge my knowledge and contribute to sustainable innovation. Curiosity and creativity drive me to turn ideas into projects and enjoy the whole process, from concept to realization.",
      "I have always been fascinated by how mathematics can describe the world. I naturally think in models, statistics and logical relationships, looking for patterns that make complex phenomena understandable. This has shaped my interest in numerical modelling and CFD, particularly thermal modelling and cooling system design, as well as the challenge of modelling battery behaviour.",
      "More recently, I have started independently exploring Artificial Intelligence, Machine Learning and Data Science. I enjoy discovering how mathematics, statistics and programming can turn ideas into practical solutions and make processes more efficient.",
    ],
  },
  projects: [
    {
      category: "CFD · Heat transfer",
      title: "Nusselt correlation",
      description:
        "Derived a Nusselt correlation for a bank of tubes through numerical simulation. Reduced the computational domain to control cost, refined the mesh around temperature gradients, selected physical models and ran simulations. Validated results against empirical correlations and developed a correlation for the specific case.",
      report: true,
    },
    {
      category: "Simulink · Dynamic modelling",
      title: "Thermal energy storage",
      description:
        "Designed a stratified water-based thermal energy storage system to meet specified energy-delivery requirements. Selected inlet flow, materials and dimensions, then developed a transient Simulink model and iteratively adjusted system properties to achieve the required performance.",
      report: true,
    },
    {
      category: "Polysun · System design",
      title: "Solar thermal systems",
      description:
        "Designed a domestic hot-water system using Polysun’s collector, storage and user models. Compared collector technologies and assessed sensitivity to collector area, tank volume, tilt and orientation. Evaluated economic performance and also designed a solar cooling system.",
      report: true,
    },
    {
      category: "Renewable energy · Student team",
      title: "EoliTO · Vertical-axis wind",
      description:
        "Studied the energy production and possible applications of EoliTO’s vertical-axis wind turbine. Combined renewable-energy production analysis and battery-system knowledge within a multidisciplinary student team.",
      report: true,
    },
    {
      category: "Battery systems · MATLAB / Simulink",
      title: "Model-based SOC estimation",
      description:
        "Modelled a lithium-ion battery pack and compared Coulomb counting with Kalman-filter state-of-charge estimation. Translated equivalent-circuit equations into a transient Simulink model, moving from continuous-time estimation to a discrete-time formulation that accounts for measurement noise.",
      report: true,
    },
    {
      category: "Data science · Geospatial analysis",
      title: "Mapping Iran’s renewable potential",
      description:
        "Assessed Iran’s solar PV, onshore wind and offshore wind potential for a 100% renewable electricity system. Analysed ERA5 time series and GIS datasets using Python, PyPSA and Linopy. Identified suitable areas using land-use, elevation, infrastructure and protected-area constraints, then estimated resource potential and installable capacity to inform energy-system scenarios.",
      link: {
        label: "View repository on GitHub",
        href: "https://github.com/morteezzaa/iran-renewable-system-analysis",
      },
    },
    {
      category: "MATLAB · Power systems",
      title: "Electromagnetic transients",
      description:
        "Built a MATLAB-based electromagnetic transients simulator for distributed transmission lines. Implemented a state-space formulation to analyse wave propagation and transient phenomena, and validated the model against Simulink simulations.",
      report: true,
    },
    {
      category: "QBlade · Aerodynamics & structures",
      title: "Utility-scale wind turbine design",
      description:
        "Designed a turbine inspired by the GE Vernova 5.3-158 Cypress in QBlade. Analysed airfoils, optimised chord and twist, and simulated aerodynamic performance and pitch control. Evaluated blade eigenfrequencies, Von Mises stress and fatigue under IEC/DIN Design Load Cases, then iterated the structure to balance strength, material use and safe operation.",
      report: true,
    },
  ],
  experience: [
    {
      date: "Mar — Oct 2026",
      title: "Intern & master’s thesis",
      organization: "Siemens Digital Industries Software · Leuven, Belgium",
      description:
        "Thermal Modelling and Evaluation of a Cabinet-Type Air-Cooled Battery Energy Storage System. Built a 3D CFD model in STAR-CCM+, coupling conjugate heat transfer with a cell equivalent-circuit model. Evaluated different operating conditions, created surrogate models for fast screening and control logic, and explored Physics AI and deep geometric learning to extrapolate thermal maps.",
    },
    {
      date: "May 2025 — Mar 2026",
      title: "Teaching assistant",
      organization: "Politecnico di Torino · Turin, Italy",
      description:
        "Assisted students with exercises and projects for the Renewable Energy course. Supported professors in preparing teaching materials for the Energy Storage course.",
    },
    {
      date: "Sep 2023 — Jun 2026",
      title: "Energy section lead · EoliTO",
      organization: "Student team · Politecnico di Torino",
      description:
        "Led the Energy section for a vertical-axis micro wind turbine project. Applied renewable energy production analysis and battery-system knowledge. Connected aerodynamic, mechanical and electrical teams to support effective collaboration.",
    },
    {
      date: "2019 — Present",
      title: "Waitress",
      organization: "Agriturismo Il Melo Verde · Valmaggiore, Italy",
    },
    {
      date: "Jun 2023",
      title: "Sales assistant",
      organization: "Concerti & Oltre · Ippodromo SNAI La Maura · Milan, Italy",
    },
  ],
  skills: [
    {
      title: "Simulation & energy",
      items: "STAR-CCM+ · CFD · Conjugate heat transfer · Design Manager · QBlade · POLYSUN",
    },
    {
      title: "Programming & tools",
      items: "MATLAB · Simulink · Python · LaTeX · Microsoft Office (Excel, PowerPoint, Word)",
    },
    {
      title: "Ways of working",
      items: "Problem solving · Self-teaching · Creativity · Working under pressure",
    },
    {
      title: "Certifications & languages",
      items: "ECDL · IELTS English C1 · ZEMS German B2",
    },
  ],
  mindset: [
    {
      title: "Stay curious.",
      description:
        "The more I understand a problem, the more I want to dig into its core.",
    },
    {
      title: "Give ideas room.",
      description:
        "Creativity is at its best when ideas can run freely and be challenged with teammates.",
    },
    {
      title: "Keep learning.",
      description:
        "Unfamiliar topics call for consistency and commitment. Ambition pushes me to refine my skills and build experience.",
    },
    {
      title: "Make space for what matters.",
      description:
        "An automation mindset helps me question repetitive work and find smarter ways to solve problems.",
    },
    {
      title: "Know the limits. Then explore them.",
      description:
        "Self-awareness gives me the opportunity to understand my limits and work beyond them.",
    },
  ],
  interests: {
    hobbies:
      "Running, cycling and the gym keep me moving. Reading, psychology, TED Talks and current affairs keep me questioning. Cooking and drawing give my creativity a different outlet.",
    other:
      "Also curious about AI, emerging technologies, health and personal finance.",
  },
  contact: {
    message: "Interested in a good exchange of ideas? I’d love to connect.",
    linkedin: "https://www.linkedin.com/in/rebecca-scribante-6a1401331/",
    phone: "+39 342 507 7987",
    phoneHref: "tel:+393425077987",
    emailPlaceholder: "Email · address to be completed",
  },
} as const;
