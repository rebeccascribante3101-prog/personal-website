export const portfolio = {
  name: "Rebecca Scribante",
  role: "Engineering & sustainable innovation",
  introduction:
    "I’m a graduate in Energy Engineering. Patience, dedication, curiosity and an entrepreneurial spirit shape my mindset: I take on new challenges, am not afraid to learn from scratch, and stay committed until I reach my goals. I think in models, statistics and logical relationships, looking for patterns that make complex phenomena understandable. This has led me to numerical modelling, CFD, thermal modelling and battery behaviour. Lately, I’ve been exploring AI, Machine Learning and Data Science independently. I want to create value from the ground up and contribute to sustainable innovation alongside people who share ideas and challenge me to think differently.",
  specialties: ["Thermal modelling & CFD", "Battery systems", "Renewable energy"],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  featuredProjectIds: ["bess", "iran", "soc", "tes"],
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
      id: "bess",
      category: "Master’s thesis · STAR-CCM+",
      title:
        "Thermal Modelling and Evaluation of a Cabinet-Type Air-Cooled Battery Energy Storage System",
      description:
        "Built a 3D STAR-CCM+ CFD model of an air-cooled BESS cabinet, coupling conjugate heat transfer with a cell equivalent-circuit model. Evaluated operating conditions, developed surrogate models for fast screening and control support, and explored Physics AI and deep geometric learning to extrapolate thermal maps.",
      image: {
        src: "/projects/bess-thermal-modelling.jpg",
        alt: "Air-cooled battery cabinet with thermal flow paths and a surrogate-model workflow.",
      },
      video: "/projects/bess-thermal-modelling.mp4",
      report: true,
    },
    {
      id: "nusselt",
      category: "CFD · Heat transfer",
      title: "Nusselt correlation extrapolation from CFD",
      description:
        "Derived a Nusselt correlation for a bank of tubes through numerical simulation. Reduced the computational domain to control cost, refined the mesh around temperature gradients, selected physical models and ran simulations. Validated results against empirical correlations and developed a correlation for the specific case.",
      image: {
        src: "/projects/nusselt-correlation.jpg",
        alt: "CFD flow paths and mesh around a pair of heated tubes.",
      },
      report: {
        href: "/projects/nusselt-correlation-report.pdf",
        label: "Download report PDF",
      },
    },
    {
      id: "tes",
      category: "Simulink · Dynamic modelling",
      title: "Thermal energy storage design in Simulink",
      description:
        "Designed a stratified water-based thermal energy storage system to meet specified energy-delivery requirements. Selected inlet flow, materials and dimensions, then developed a transient Simulink model and iteratively adjusted system properties to achieve the required performance.",
      image: {
        src: "/projects/thermal-energy-storage.jpg",
        alt: "Stratified water storage tank alongside a transient response plot.",
      },
      report: {
        href: "/projects/ENERGY_STORAGE__def%20(2)_250609_095530.pdf",
        label: "Download report PDF",
      },
    },
    {
      id: "solar-thermal",
      category: "Polysun · System design",
      title: "Solar thermal system design in POLYSUN",
      description:
        "Designed a domestic hot-water system using Polysun’s collector, storage and user models. Compared collector technologies and assessed sensitivity to collector area, tank volume, tilt and orientation. Evaluated economic performance and also designed a solar cooling system.",
      image: {
        src: "/projects/solar-thermal-systems.jpg",
        alt: "Solar thermal collector connected to a storage tank and domestic hot water.",
      },
      report: {
        href: "/projects/solar-thermal-system-report.pdf",
        label: "Download report PDF",
      },
    },
    {
      id: "wind-to-water",
      category: "Renewable energy · Community water",
      title: "Wind to Water",
      description:
        "Assessed wind-energy potential for a community water system and developed a site-producibility app for EoliTO’s vertical-axis wind turbine.",
      image: {
        src: "/projects/wind-to-water.jpg",
        alt: "Vertical-axis wind turbine powering a community water system.",
      },
      report: true,
    },
    {
      id: "iran",
      category: "Data science · Geospatial analysis",
      title: "Mapping Iran’s renewable potential with data science",
      description:
        "Assessed Iran’s solar PV, onshore wind and offshore wind potential for a 100% renewable electricity system. Analysed ERA5 time series and GIS datasets using Python, PyPSA and Linopy. Identified suitable areas using land-use, elevation, infrastructure and protected-area constraints, then estimated resource potential and installable capacity to inform energy-system scenarios.",
      image: {
        src: "/projects/iran-renewable-potential.jpg",
        alt: "Map of Iran showing candidate sites for solar and wind energy.",
      },
      animation: "/projects/iran-renewable-energy-animation.html",
      link: {
        label: "View repository on GitHub",
        href: "https://github.com/morteezzaa/iran-renewable-system-analysis",
      },
    },
    {
      id: "transients",
      category: "MATLAB · Power systems",
      title: "Electromagnetic transients line modelling in MATLAB",
      description:
        "Built a MATLAB-based electromagnetic transients simulator for distributed transmission lines. Implemented a state-space formulation to analyse wave propagation and transient phenomena, and validated the model against Simulink simulations.",
      image: {
        src: "/projects/electromagnetic-transients.jpg",
        alt: "Transmission-line equivalent circuit and MATLAB versus Simulink response plot.",
      },
      animation: "/projects/distributed-transmission-line-animation.html",
      report: {
        href: "/projects/ReportTemplate_4__260223_002359.pdf",
        label: "Download report PDF",
      },
    },
    {
      id: "wind-turbine",
      category: "QBlade · Aerodynamics & structures",
      title: "Wind turbine design in QBlade",
      description:
        "Designed a turbine inspired by the GE Vernova 5.3-158 Cypress in QBlade. Analysed airfoils, optimised chord and twist, and simulated aerodynamic performance and pitch control. Evaluated blade eigenfrequencies, Von Mises stress and fatigue under IEC/DIN Design Load Cases, then iterated the structure to balance strength, material use and safe operation.",
      image: {
        src: "/projects/wind-turbine-design.jpg",
        alt: "Wind-turbine rotor and blade profile showing aerodynamic and structural design.",
      },
      animation: "/projects/wind-turbine-aerodynamics-animation.html",
      report: {
        href: "/projects/Master_Thesis_Template__PoliTo_%20(4).pdf",
        label: "Download report PDF",
      },
    },
    {
      id: "soc",
      category: "Battery systems · MATLAB / Simulink",
      title: "Model-based SOC estimation",
      description:
        "Modelled a lithium-ion battery pack and compared Coulomb counting with Kalman-filter state-of-charge estimation. Translated equivalent-circuit equations into a transient Simulink model, moving from continuous-time estimation to a discrete-time formulation that accounts for measurement noise.",
      image: {
        src: "/projects/battery-soc-estimation.jpg",
        alt: "Lithium-ion battery pack and a discrete-time state-of-charge estimation workflow.",
      },
      report: {
        href: "/projects/battery-soc-estimation-report.pdf",
        label: "Download report PDF",
      },
    },
    {
      id: "rul",
      category: "Battery systems · NASA ageing data",
      title: "Data-driven SOH and RUL prediction",
      description:
        "Processed NASA lithium-ion ageing data to track degradation and calculate state of health (SOH). Trained an LSTM to model capacity fade and forecast future battery health, then compared predictions with measurements to assess remaining useful life (RUL).",
      image: {
        src: "/projects/battery-rul-estimation.jpg",
        alt: "Lithium-ion battery ageing data and an LSTM forecast of state of health and remaining useful life.",
      },
      animation: "/projects/battery-soh-rul-animation.html",
      link: {
        label: "View repository on GitHub",
        href: "https://github.com/pvmctbd/RUL-Estimation-python",
      },
      report: {
        href: "/projects/battery-rul-estimation-report.pdf",
        label: "Download report PDF",
      },
    },
  ],
  experience: [
    {
      date: "Mar — Oct 2026",
      title: "Intern & master’s thesis",
      organization: "Siemens Digital Industries Software · Leuven, Belgium",
      logo: {
        src: "/experience-logos/siemens.png",
        alt: "Siemens logo",
        width: 400,
        height: 400,
      },
      description:
        "Built a 3D CFD model in STAR-CCM+, coupling conjugate heat transfer with a cell equivalent-circuit model. Evaluated different operating conditions, created surrogate models for fast screening and control logic, and explored Physics AI and deep geometric learning to extrapolate thermal maps.",
    },
    {
      date: "May 2025 — Mar 2026",
      title: "Teaching assistant",
      organization: "Politecnico di Torino · Turin, Italy",
      logo: {
        src: "/experience-logos/politecnico-di-torino.png",
        alt: "Politecnico di Torino logo",
        width: 1746,
        height: 768,
        theme: "light",
      },
      description:
        "Assisted students with exercises and projects for the Renewable Energy course. Supported professors in preparing teaching materials for the Energy Storage course.",
    },
    {
      date: "Sep 2023 — Jun 2026",
      title: "Energy section lead · EoliTO",
      organization: "Student team · Politecnico di Torino",
      logo: {
        src: "/experience-logos/eolito.png",
        alt: "EoliTO Engineering Student Team logo",
        width: 707,
        height: 282,
      },
      description:
        "Led the Energy section for a vertical-axis micro wind turbine project. Applied renewable energy production analysis and battery-system knowledge. Connected aerodynamic, mechanical and electrical teams to support effective collaboration.",
    },
    {
      date: "2019 — Present",
      title: "Waitress",
      organization: "Agriturismo Il Melo Verde · Valmaggiore, Italy",
      logo: {
        src: "/experience-logos/il-melo-verde.png",
        alt: "Il Melo Verde Agriturismo logo",
        width: 768,
        height: 768,
      },
    },
    {
      date: "Jun 2023",
      title: "Sales assistant",
      organization: "Concerti & Oltre · Ippodromo SNAI La Maura · Milan, Italy",
    },
  ],
  education: [
    {
      date: "Sep 2024 — Nov 2026",
      title: "Master’s degree in Energy and Nuclear Engineering",
      organization:
        "Politecnico di Torino · Renewable Energy Systems track",
    },
    {
      date: "Sep 2025 — Mar 2026",
      title: "Erasmus+ exchange",
      organization: "Technische Universität Berlin · Berlin, Germany",
      description:
        "Studied energy, mechanical and electrical engineering in an international academic environment.",
    },
    {
      date: "Sep 2021 — Sep 2024",
      title: "Bachelor’s degree in Energy Engineering",
      organization: "Politecnico di Torino · Turin, Italy",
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
    email: "rebeccascribante3101@gmail.com",
    emailHref: "mailto:rebeccascribante3101@gmail.com",
  },
} as const;
