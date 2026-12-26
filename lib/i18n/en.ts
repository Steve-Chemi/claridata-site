import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    siteName: "CLARIDATA",
    baseTitle: "CLARIDATA — Data & AI advisory and delivery leadership",
    baseDescription:
      "CLARIDATA helps organizations frame, steer and deliver their Data and AI transformations. Advisory, governance, BI and applied AI for business impact.",
  },
  nav: {
    home: "Home",
    expertises: "Expertise",
    realisations: "Case studies",
    technologies: "Technologies",
    insights: "Insights",
    contact: "Contact",
  },
  common: {
    mainNav: "Main navigation",
    bookCall: "Book a 30-minute call",
    bookCallShort: "Book a call",
    downloadPdf: "Download the overview",
    downloadPdfLong: "Download the CLARIDATA overview",
    learnMore: "Learn more",
    viewAll: "View all",
    readMore: "Read the article",
    back: "Back",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageSwitch: "Switch language",
    skipToContent: "Skip to main content",
  },
  home: {
    hero: {
      title: "Turning Data and AI complexity into decisions and results.",
      /** Le même titre, découpé pour l'affichage. */
      titleLines: ["Turning Data", "and AI complexity", "into decisions", "and results."],
      pause: "Pause the slideshow",
      play: "Resume the slideshow",
      text: "Advisory and decision leadership, powered by data.",
      ctaSecondary: "Explore our expertise"
    },
    method: {
      title: "From ambition to tangible results.",
      steps: [
        {
          title: "Frame",
          text: "An ambition becomes a roadmap."
        },
        {
          title: "Align",
          text: "Business, IT and Data move together."
        },
        {
          title: "Steer",
          text: "Cost, schedule, quality: kept on course."
        },
        {
          title: "Deliver",
          text: "An experiment becomes a solution people use."
        }
      ]
    },
    expertisesSection: {
      discover: "Explore this expertise",
      title: "Seven areas of expertise to move your transformations forward.",
      viewAll: "All areas of expertise"
    },
    why: {
      title: "Expertise that connects vision to execution.",
      pillars: [
        {
          title: "Strategy",
          text: "Business stakes before technology."
        },
        {
          title: "Data & AI",
          text: "Technical and functional command."
        },
        {
          title: "Business",
          text: "Solutions people genuinely use."
        },
        {
          title: "Delivery",
          text: "Clear decisions, priorities and roles."
        }
      ]
    },
    stats: {
      title: "Experience built in the field."
    },
    cases: {
      title: "Transformations steered end to end.",
      viewAll: "All case studies"
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "What does a senior Data & AI consultant do?",
          answer:
            "A senior Data & AI consultant such as CLARIDATA frames, steers and secures an organization's Data and AI transformations: from strategy to execution, including governance and team adoption. It brings expertise that is operational from day one on complex programs.",
        },
        {
          question: "What's the difference between Data advisory and Data business analysis?",
          answer:
            "Data advisory defines the strategy, roadmap and governance of a Data or AI program. Data business analysis then translates these directions into concrete specifications and coordinates IT, Data and business teams through deployment. CLARIDATA covers both.",
        },
        {
          question: "Does CLARIDATA work on short or long-term missions?",
          answer:
            "CLARIDATA adapts to the format that fits your need: a short framing engagement of a few weeks, program leadership support over several months, or ongoing support for a Data or AI program. The first conversation helps define the right format.",
        },
        {
          question: "Why hire a Data governance consultant?",
          answer:
            "Without Data governance, data quality degrades and teams lose trust in their reporting tools. A Data governance consultant structures the roles, business rules and quality controls needed to make data reliable over the long run.",
        },
        {
          question: "Does CLARIDATA support Microsoft Fabric projects?",
          answer:
            "Yes. CLARIDATA acts as a Microsoft Fabric consultant on framing, migration and program leadership for Data platforms built on this ecosystem, alongside Azure, Power BI and other Microsoft data tools.",
        },
        {
          question: "What happens during a first conversation with CLARIDATA?",
          answer:
            "The first contact is a free, no-commitment 30-minute call to understand your challenges and identify the first concrete steps. It can be booked directly online from the site.",
        },
      ],
    },
    finalCta: {
      title: "A complex Data or AI initiative to structure?",
      text: "30 minutes to understand your challenges and identify the first concrete steps.",
    },
  },
  expertisesPage: {
    metaTitle: "Expertise — Advisory, business analysis, governance, BI and AI",
    metaDescription:
      "Data/AI advisory and program leadership, business analysis, data governance and quality, system migrations, BI, applied AI and change management.",
    title: "Seven areas of expertise, from strategy to adoption.",
    servicesLabel: "Typical engagements",
  },
  realisationsPage: {
    metaTitle: "Case studies — Data & AI transformations delivered",
    metaDescription:
      "Real-world Data and AI transformations: system migrations, Data platform build-up, AI for customer service, predictive performance management.",
    title: "Transformations steered end to end.",
    intro:
      "For confidentiality reasons, clients remain anonymous.",
    challenge: "Challenge",
    intervention: "Engagement",
    result: "Outcome",
  },
  technologiesPage: {
    metaTitle: "Technologies — Technology in service of business goals",
    metaDescription:
      "Microsoft Fabric, Azure, Power BI, Dataiku, Salesforce, SAP, Python… The technologies CLARIDATA works with, organized by usage.",
    title: "Technology in service of business goals.",
    intro:
      "Never an end in itself: the right tool for each context.",
    contextLabel: "Typical usage",
  },
  insightsPage: {
    metaTitle: "Insights — Perspectives on Data, AI and transformation",
    metaDescription:
      "Perspectives and lessons learned on Data, AI and organizational transformation.",
    title: "Insights",
    subtitle: "Lessons learned on Data, AI and transformation.",
    published: "Published on",
    backToList: "All articles",
    minRead: "min read",
  },
  contactPage: {
    metaTitle: "Contact — Book a 30-minute call",
    metaDescription:
      "A complex Data or AI initiative to structure? Let's spend 30 minutes understanding your challenges and identifying the first concrete steps.",
    title: "A complex Data or AI initiative to structure?",
    text: "30 minutes to understand your challenges and identify the first concrete steps.",
    calendarTitle: "Book a slot",
    calendarText: "Data & AI discovery call",
    formTitle: "Or send us a message",
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      role: "Job title",
      sector: "Industry",
      needType: "Type of need",
      needOptions: [
        "Data / AI advisory & program leadership",
        "Data & AI business analysis",
        "Data governance & quality",
        "System migration / transformation",
        "BI & performance management",
        "Applied AI",
        "Change management",
        "Other",
      ],
      description: "Project description",
      deadline: "Target timeline",
      orgSize: "Organization size",
      budget: "Indicative budget",
      required: "required",
      optionalSection: "Tell us more about the project (optional)",
      submit: "Send message",
      submitting: "Sending…",
      privacy:
        "The information you share is used solely to respond to your request. No data is shared with third parties.",
      success:
        "Thank you for your message. We will get back to you within 24 to 48 business hours.",
      error:
        "Something went wrong while sending your message. Please try again, or email us directly at contact@claridata.fr.",
    },
  },
  aboutPage: {
    metaTitle: "The expertise behind CLARIDATA",
    metaDescription:
      "CLARIDATA was founded by Steve Chemi, a Data & AI consultant specialized in steering complex transformations, data governance, Business Intelligence and applied AI.",
    title: "The expertise behind CLARIDATA",
    paragraphs: [
      "CLARIDATA was founded by Steve Chemi, a Data & AI consultant specialized in steering complex transformations.",
      "Two strengths combined: hands-on technical expertise, and leadership of programs, teams and business stakeholders.",
    ],
    fields: [
      "Data & AI program leadership",
      "Data governance",
      "Business Intelligence",
      "Applied AI",
      "System migration",
      "Business applications",
    ],
    linkedinCta: "Follow CLARIDATA on LinkedIn",
  },
  footer: {
    tagline: "Advisory and decision leadership, powered by data.",
    about: "About CLARIDATA",
    founder: "The founder",
    navigation: "Navigation",
    resources: "Resources",
    legal: "Legal",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
    cookies: "Cookie settings",
    rights: "All rights reserved.",
  },
  legalPages: {
    legalNotice: {
      metaTitle: "Legal notice",
      title: "Legal notice",
    },
    privacy: {
      metaTitle: "Privacy policy",
      title: "Privacy policy",
    },
    cookies: {
      metaTitle: "Cookie settings",
      title: "Cookie settings",
    },
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved.",
    backHome: "Back to home",
  },
};
