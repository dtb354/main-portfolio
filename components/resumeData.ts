export type ResumeItem = {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
};

export const resumeItems: ResumeItem[] = [
  {
    title: "Full Stack Engineer - Intern",
    company: "Leiden University Medical Center",
    location: "Leiden, Netherlands",
    period: "September 2026 - Present",
    description: "Building the web application behind mijndnamedicatiepas.nl, where patients" + 
    " scan the QR code on their DNA medication pass and receive medication advice based on their " +
    "pharmacogenetic profile, with the bioinformatics team at LUMC. " +
    "In an LUMC led study of nearly 7,000 patients across 7 European countries (The Lancet, 2023), " +
    "tailoring medication to DNA with this pass led to 30% fewer adverse side effects.",
    highlights: [
      "Researched and chose the platform's architecture based on the design requirements, the team's Python background and long-term maintainability: server-rendered Flask instead of a Javascript framework.",
      "Rebuilt the static website as a Flask application with reusable Jinja templates",
      "Built the patient-facing 'Mijn Pas' platform: medication advice, gene overview and genetic varient pages, with a phenotype filter and issuer information per lab.",
      "Integrated the existing pharmacogenetics pipeline into the application, porting it from a seperate service. The QR profile is decoded, translated to G-Standaard codes and checked against the G-Standaard (Z-Index) pharmacogenetics protocols, then shown as readable advice.",
      "Built lightweight SPA-style navigation in plain Javascript: server-rendered HTML fragments loaded via fetch, with browser history support and a full fallback without Javascript.",
      "Applied WCAG AA accessibility guidelines and made the pages responsive, since patients open them on their phone after scanning."
    ]
  },
  {
    title: "Peercoach",
    company: "Rotterdam University of Applied Sciences",
    location: "Rotterdam, Netherlands",
    period: "August 2025 - July 2026",
    description:
      "Provided guidance and support to first-year students with coursework and projects",
    highlights: [
      "Simulated the role of a Senior Engineer by performing code reviews while upholding OWASP and WCAG guidelines in quality",
      "Helping students in the understanding of HTML/CSS, Javascript, PHP, MySQL databases, and product/user research",
      "Developed skills in mentorship and demonstrated high level understanding of programming and software development processes",
    ],
  },
  {
    title: "Provo CAPS - Engineering & Industrial Design Student",
    company: "Provo Center of Advanced Professional Students",
    location: "Provo, UT",
    period: "January 2022 - May 2022",
    description:
      "Designed a wellness room for students at Timpview High School to relax from studies in a cross-disciplinary team",
    highlights: [
      "Delivered a well executed wellness room concept that followed budget guidelines and exceeded expectations",
      "Worked together with a business- and health student to generate ideas and gain insight from other practices",
      "Developed skills in UX research and IoT applications for the healthcare of students and built professional skills in communicating with clients and stakeholders",
    ],
  },
  {
    title: "Intern - Architect",
    company: "Pontis AG",
    location: "Springville, UT",
    period: "September 2020 - Februari 2021",
    description:
      "Worked on a 3 bedroom housing project for a client under the guidance of a senior engineer",
    highlights: [
      "Underwent the entire process from concept, to design, to execution",
      "Polished my skills in AutoDesk Revit and AutoCAD",
      "Built professional experience in communicating my thought process, creativity, and findings with colleagues",
    ],
  },
];
