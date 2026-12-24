// Everything the landing page says lives here. Edit this file and the page updates.
// Facts come from my_knowledge/about_suzy.md. Keep the two in step.
const LINKEDIN = "https://www.linkedin.com/in/suzypetrosyan/";

export const content = {
  name: "Suzy Petrosyan",
  credentials: "MPH, CHES®",
  nav: [
    { label: "Services", href: "#services" },
    { label: "Experience", href: "#experience" },
    { label: "Project", href: "#project" },
    { label: "About", href: "#about" },
  ],
  assistantLabel: "Ask the assistant",
  role: "Independent consultant, Los Angeles",
  headline: "Strategic partnerships that move from vision to implementation.",
  intro:
    "I help public, nonprofit, education and healthcare organizations build cross-sector partnerships, strengthen their capacity, and turn complex strategy into work that gets done.",
  contact: { label: "Connect on LinkedIn", href: LINKEDIN },
  secondary: { label: "View my work", href: "#experience" },

  impact: [
    { figure: "20+ years", note: "across workforce, education, healthcare, human services and nonprofit leadership" },
    { figure: "$14 million", note: "grant program led, supporting registered apprenticeships in nursing care" },
    { figure: "5,500+", note: "nursing home workers reached through expanded training and support services" },
  ],

  services: {
    title: "How I help",
    items: [
      {
        title: "Strategic partnerships",
        note: "Connecting government, employers, labor, educators, philanthropy and community organizations around shared goals and collaborative governance.",
      },
      {
        title: "Strategy and implementation",
        note: "Strategic planning, organizational improvement and the practical action plans that carry a strategy through to delivery.",
      },
      {
        title: "Funding and program growth",
        note: "Grant strategy, funding development, portfolio management and program design that can scale.",
      },
      {
        title: "Workforce and education systems",
        note: "Career pathways, registered apprenticeships and healthcare workforce initiatives that advance economic mobility.",
      },
    ],
  },

  audiences: {
    title: "Who I work with",
    items: [
      "Nonprofits and philanthropy",
      "Government and public agencies",
      "Workforce boards and organizations",
      "Education and healthcare institutions",
      "Employers and industry partnerships",
    ],
  },

  engagement: {
    title: "Current engagement",
    role: "Workforce & Education Partnerships Fellow",
    org: "California Health & Human Services Agency, Office of Policy and Strategic Planning",
    // Keep this line: it separates the consulting engagement from agency employment.
    arrangement: "Embedded through an independent consulting engagement with Catalyst Exchange, October 2026 to present.",
    note: "Supporting workforce and education partnerships and the implementation of federal policy changes affecting California's health and human services systems, in coordination with state and county partners.",
  },

  experience: {
    title: "Selected experience",
    items: [
      {
        org: "UCLA Extension",
        role: "Inaugural Portfolio Director, Lifelong Learning",
        dates: "2025–2026",
        note: "Oversaw operations and strategic growth across the Lifelong Learning portfolio, including the Osher Lifelong Learning Institute.",
      },
      {
        org: "South Bay Workforce Investment Board",
        role: "Director of Special Projects and Development",
        dates: "2024–2025",
        note: "Increased funding by approximately $7 million within nine months through strategic partnerships and innovative funding approaches.",
      },
      {
        org: "Center for Caregiver Advancement",
        role: "Program Coordinator to Senior Director of Programs",
        dates: "2015–2024",
        note: "Led a $14 million grant program supporting apprenticeship training for approximately 500 Certified Nursing Assistants and 12 Licensed Vocational Nurses.",
      },
    ],
  },

  project: {
    title: "Featured project",
    name: "Family Care Navigator",
    note: "An emerging AI-enabled, human-supported initiative to help working adults manage care for aging parents alongside their careers. It explores personalized caregiving roadmaps and clearer routes to Medicare, Medi-Cal, IHSS and community services.",
    link: { label: "Visit Family Care Navigator", href: "https://familycarenavigator.neocities.org/#" },
  },

  about: {
    title: "Leadership and credentials",
    philosophy:
      "Strong organizations combine clear strategy with high-performing teams, authentic relationships, community voice, and systems that make it easier for people to succeed.",
    facts: [
      { label: "Board service", text: "Pathways LA Board of Directors, serving on the Finance, Strategic Planning and Board Development committees" },
      { label: "Education", text: "Master of Public Health, California State University, Northridge. Bachelor of Science in Psychobiology, UCLA" },
      { label: "Certification", text: "Certified Health Education Specialist (CHES®)" },
      { label: "Now exploring", text: "Agentic AI, data analytics and responsible, practical uses of technology in service delivery" },
    ],
  },

  closing: {
    title: "Have a partnership or initiative in mind?",
    note: "I welcome conversations about consulting, strategic growth and cross-sector collaboration.",
  },
};
