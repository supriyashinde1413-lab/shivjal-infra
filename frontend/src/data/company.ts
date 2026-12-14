export interface QualityPillar {
  id: string
  number: string
  title: string
  benefit: string
  qualityNote: string
}

export interface CoreValueItem {
  id: string
  number: string
  title: string
  description: string
}

export interface ProcessStage {
  step: string
  title: string
  summary: string
  deliverable: string
}

export const companyInfo = {
  brandName: 'SHIVJAL INFRA',
  brandTagline: 'Real Estate & Architecture',
  legalName: 'SHIVJAL INFRA PRIVATE LIMITED',
  profileSummary:
    'A leading real estate and architectural development company committed to building high-quality and thoughtfully designed residential and commercial projects.',
  address:
    'Gala No. 3, Shree Sai Plaza, Near Anant Mangal Karyala, Kolki / Phaltan, Dist. Satara, Maharashtra – 415523, India',
  mapQuery: 'Shree Sai Plaza, Kolki, Phaltan, Satara, Maharashtra 415523',
  phone: '+91 96570 31112',
  whatsapp: '+91 96570 31112',
  email: 'bhosale.sachin@gmail.com',
  cin: 'CIN: U41001PN2024PTC229428',
} as const

export const COMPANY_INFO = {
  name: companyInfo.brandName,
  introHeading: 'MORE THAN STRUCTURES. WE BUILD FUTURES.',
  introVerifiedOverview: null as string | null,
  introEditorialNote:
    'At Shivjal Infra, every development begins with enduring architectural proportion, disciplined engineering, and a steadfast commitment to transparent client stewardship.',
  ctaHeading: "LET'S BUILD YOUR NEXT DREAM.",
  ctaSubtitle:
    'Connect with our advisory desk to explore upcoming developments, architectural consultations, and private site visits.',
} as const

export const WHY_CHOOSE_PILLARS: readonly QualityPillar[] = [
  {
    id: 'architectural-discipline',
    number: '01',
    title: 'Architectural Precision',
    benefit:
      'Thoughtful spatial planning designed for natural light, cross-ventilation, and lasting aesthetic poise.',
    qualityNote: 'Proportion & Daylight First',
  },
  {
    id: 'material-integrity',
    number: '02',
    title: 'Enduring Material Craft',
    benefit:
      'Carefully specified structural systems and refined exterior finishes built to age with grace.',
    qualityNote: 'Structural Longevity',
  },
  {
    id: 'transparent-stewardship',
    number: '03',
    title: 'Transparent Documentation',
    benefit:
      'Clear milestone communication, structured advisory guidance, and straightforward buyer documentation.',
    qualityNote: 'Clarity at Every Step',
  },
  {
    id: 'client-experience',
    number: '04',
    title: 'Dedicated Client Experience',
    benefit:
      'Guided site walkthroughs and attentive post-inquiry support tailored around each family and investor.',
    qualityNote: 'Personal Advisory Desk',
  },
] as const

export const ABOUT_PAGE_DATA = {
  heroEyebrow: 'About Shivjal Infra',
  heroTitle: 'Building Dreams. Creating Landmarks.',
  heroSubtitle:
    'A real estate and infrastructure practice guided by architectural discipline, material honesty, and long-term client trust.',
  overviewLead:
    'Architecture shapes how families live, gather, and invest across generations. Shivjal Infra approaches every site with respect for proportion, structural soundness, and clarity of execution.',
  verifiedBackground: null as string | null,
  verifiedLeadershipNote: null as string | null,
  backgroundPillars: [
    {
      title: 'Thoughtful Site Planning',
      detail:
        'Each project starts by studying orientation, approach, daylight, and neighborhood context before structural lines are drawn.',
    },
    {
      title: 'Disciplined Engineering',
      detail:
        'Equal attention goes into the unseen structural core, waterproofing, and services infrastructure as into the visible facade.',
    },
    {
      title: 'Accountable Client Desk',
      detail:
        'Buyers and stakeholders receive clear communication, documented milestones, and direct access throughout their journey.',
    },
  ],
  vision:
    'To shape enduring spaces and landmarks defined by architectural calm, structural integrity, and lasting trust for every homeowner and partner.',
  mission:
    'To deliver thoughtful real estate developments and property solutions with transparent communication, disciplined execution, and genuine care from first inquiry to handover.',
  coreValues: [
    {
      id: 'integrity',
      number: '01',
      title: 'Integrity in Practice',
      description:
        'Clear commitments, verified specifications, and honest communication at every stage of engagement.',
    },
    {
      id: 'craft',
      number: '02',
      title: 'Architectural Craft',
      description:
        'Restrained elegance, durable natural finishes, and functional floorplates designed for real everyday living.',
    },
    {
      id: 'stewardship',
      number: '03',
      title: 'Client Stewardship',
      description:
        'Respecting the significance of every real estate decision with patient guidance and responsive support.',
    },
    {
      id: 'longevity',
      number: '04',
      title: 'Structural Longevity',
      description:
        'Prioritizing build quality, safety standards, and maintainable detailing built to endure across decades.',
    },
  ] satisfies readonly CoreValueItem[],
  workingProcess: [
    {
      step: '01',
      title: 'Site Evaluation & Feasibility',
      summary:
        'Assessing site geometry, connectivity, regulatory alignment, and spatial potential before committing to a master layout.',
      deliverable: 'Context & Brief Alignment',
    },
    {
      step: '02',
      title: 'Architectural & Engineering Design',
      summary:
        'Developing cohesive elevations, functional floorplans, natural-light studies, and coordinated structural drawings.',
      deliverable: 'Coordinated Design Blueprint',
    },
    {
      step: '03',
      title: 'Structured Execution & Quality Checks',
      summary:
        'Coordinating site engineering, material verification, and staged inspection checkpoints throughout construction.',
      deliverable: 'Milestone Quality Audits',
    },
    {
      step: '04',
      title: 'Documentation & Handover Care',
      summary:
        'Guiding buyers through transparent paperwork, site walkthroughs, and structured post-handover assistance.',
      deliverable: 'Guided Handover',
    },
  ] satisfies readonly ProcessStage[],
} as const
