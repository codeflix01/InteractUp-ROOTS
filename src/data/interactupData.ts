export type RoutePath =
  | '/'
  | '/initiatives'
  | '/students'
  | '/professionals'
  | '/opportunities'
  | '/communication'
  | '/mind-nutrients'
  | '/entrepreneurship'
  | '/international'
  | '/community'
  | '/colleges'
  | '/companies'
  | '/social-impact'
  | '/about'
  | '/committee'
  | '/apply'
  | '/portal'
  | '/gallery';

export type RootsPillar = 'Learn' | 'Lead' | 'Build' | 'Collaborate' | 'Create Impact';

export type ExperienceMode = 'Cinematic' | 'Balanced' | 'Lightweight';

export const MEDIA_ASSETS = {
  officialLogo: '/src/assets/images/interactup_official_logo.png',
  officialLogoLight: '/src/assets/images/interactup_official_logo_light.png',
  portalCampus: '/src/assets/images/portal_campus_vista_1796983817000.jpg',
  speakingStage: '/src/assets/images/youth_speaking_stage_1796983814935.jpg',
  buildersWorkshop: '/src/assets/images/youth_builders_workshop_1796983813876.jpg',
  debateForum: '/src/assets/images/campus_debate_forum_1796983813801.jpg',
  mentorshipLounge: '/src/assets/images/professional_mentorship_lounge_1796983816581.jpg',
  socialImpact: '/src/assets/images/social_impact_community_1796983815474.jpg',
  studentWalker1: '/src/assets/images/student_walker_1_1796985135000.jpg',
  studentWalker2: '/src/assets/images/student_walker_2_1796985135457.jpg',
  studentWalker3: '/src/assets/images/student_walker_3_1796985136597.jpg',
  warmLibrary: '/src/assets/images/warm_library_studio_1796985159640.jpg',
  warmAcousticStudio: '/src/assets/images/warm_acoustic_studio_1796985137716.jpg',
} as const;

export const OFFICIAL_LINKS = {
  website: 'https://interactup.in/',
  about: 'https://interactup.in/#about',
  initiatives: 'https://interactup.in/#initiatives',
  speakerBooth: 'https://interactup.in/booth',
  streakSystem: 'https://interactup.in/#streak-system',
  immersion: 'https://interactup.in/immersion.html',
  mindNutrients: 'https://forms.gle/HPDf9FKAobU9k91t7',
  mindNutrientsSection: 'https://interactup.in/#nutrients',
  startupPitch: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  startupSection: 'https://interactup.in/#startup',
  membership: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  portal: 'https://interactup.in/#portal',
  competitions: 'https://interactup.in/#announcements',
  collaborations: 'https://interactup.in/#impact',
  committee: 'https://interactup.in/#committee',
  gallery: 'https://interactup.in/#gallery',
  whatsappDirect: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
} as const;

export const VERIFIED_METRICS = [
  { value: '6,000+', label: 'Members' },
  { value: '45+', label: 'Campuses' },
  { value: '120+', label: 'Speaking & Debate Showcases' },
] as const;

export interface AudiencePathway {
  id: string;
  label: string;
  route: RoutePath;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
}

export const AUDIENCE_PATHWAYS: AudiencePathway[] = [
  {
    id: 'students',
    label: 'Students',
    route: '/students',
    tagline: 'Your Next Chapter',
    description:
      'Build communication fluency, compete nationally, execute live industry projects, and accelerate career readiness.',
    image: MEDIA_ASSETS.debateForum,
    highlights: ['Fluency & Weekend Sessions', 'Live Projects', 'ROOTS 7/30/90 Journey'],
  },
  {
    id: 'colleges',
    label: 'Colleges',
    route: '/colleges',
    tagline: 'Campus of Tomorrow',
    description:
      'Launch official InteractUp campus chapters, multi-day university immersion programs, and structured leadership tracks.',
    image: MEDIA_ASSETS.portalCampus,
    highlights: ['Official College Chapters', 'University Immersion', 'Campus Experience Builder'],
  },
  {
    id: 'professionals',
    label: 'Professionals',
    route: '/professionals',
    tagline: 'Executive Community & Mentorship',
    description:
      'Join high-trust peer networks, Connect Circles, career referrals, and mentorship forums for early- and mid-career leaders.',
    image: MEDIA_ASSETS.mentorshipLounge,
    highlights: ['InteractUp Professionals', 'Connect Circle', 'Career Vault & Referrals'],
  },
  {
    id: 'companies',
    label: 'Companies',
    route: '/companies',
    tagline: 'Collaboration Studio',
    description:
      'Partner on pan-India student market research, corporate audits, campus activations, and national innovation challenges.',
    image: MEDIA_ASSETS.buildersWorkshop,
    highlights: ['Corporate Audits', 'Market Research', 'Brand Impact Simulator'],
  },
  {
    id: 'global',
    label: 'Global',
    route: '/international',
    tagline: 'InteractUp International',
    description:
      'Cross-border youth delegations, international communication exchanges, and global peer fellowships.',
    image: MEDIA_ASSETS.speakingStage,
    highlights: ['Global Delegations', 'Cross-Border Chapters', 'International Forums'],
  },
];

export interface RootsDestination {
  id: string;
  pillar: RootsPillar;
  subtitle: string;
  description: string;
  route: RoutePath;
  initiatives: string[];
  accentNote: string;
  image: string;
  orbitAngle: number;
  orbitHeight: number;
}

export const ROOTS_DESTINATIONS: RootsDestination[] = [
  {
    id: 'learn',
    pillar: 'Learn',
    subtitle: 'Build real-world skills',
    description:
      'Master public speaking, structured reasoning, financial valuations, applied AI workflows, and executive communication.',
    route: '/communication',
    initiatives: ['Fluency & Weekend Sessions', 'Mind Nutrients', 'Theatre Group', 'LinkedIn Personal Branding'],
    accentNote: 'Communication & Hard Skills',
    image: MEDIA_ASSETS.speakingStage,
    orbitAngle: -2.4,
    orbitHeight: 1.15,
  },
  {
    id: 'lead',
    pillar: 'Lead',
    subtitle: 'Create impact on campus',
    description:
      'Step onto national stages through InspireTalk, critical-thinking arenas, committee governance, and official campus chapters.',
    route: '/initiatives',
    initiatives: ['InspireTalk', 'Core Student Community', 'National Competitions', 'Campus Chapters'],
    accentNote: 'Leadership & Visibility',
    image: MEDIA_ASSETS.debateForum,
    orbitAngle: -0.75,
    orbitHeight: 1.05,
  },
  {
    id: 'build',
    pillar: 'Build',
    subtitle: 'Turn ideas into action',
    description:
      'Transform concepts into real ventures and execution portfolios via Blueprint Syndicate, Start-Up Group, and Live Projects.',
    route: '/entrepreneurship',
    initiatives: ['Blueprint Syndicate', 'Start-Up Group', 'Live Projects'],
    accentNote: 'Ventures & Execution',
    image: MEDIA_ASSETS.buildersWorkshop,
    orbitAngle: -3.25,
    orbitHeight: -0.25,
  },
  {
    id: 'collaborate',
    pillar: 'Collaborate',
    subtitle: 'Work with peers, mentors and brands',
    description:
      'Connect across students, working professionals, universities, and industry partners through high-trust programs.',
    route: '/professionals',
    initiatives: ['InteractUp Professionals', 'Connect Circle', 'Institutional & Brand Collaborations'],
    accentNote: 'Network & Partnerships',
    image: MEDIA_ASSETS.mentorshipLounge,
    orbitAngle: 0.25,
    orbitHeight: -0.35,
  },
  {
    id: 'create-impact',
    pillar: 'Create Impact',
    subtitle: 'Drive meaningful change',
    description:
      'Extend leadership into educational outreach, grassroots civic initiatives, and international youth collaborations.',
    route: '/social-impact',
    initiatives: ['InteractUp Social', 'InteractUp International', 'Impact in 15 Volunteering'],
    accentNote: 'Civic & Global Purpose',
    image: MEDIA_ASSETS.socialImpact,
    orbitAngle: -1.65,
    orbitHeight: -1.15,
  },
];

export interface Initiative {
  id: string;
  number: string;
  name: string;
  pillar: RootsPillar;
  motif: 'microphone' | 'books' | 'stage' | 'theatre' | 'portfolio' | 'prototype' | 'globe' | 'campus' | 'circle' | 'heart' | 'briefcase' | 'rocket' | 'layers';
  summary: string;
  fullDescription: string;
  audience: string;
  cadence: string;
  eligibility: string;
  outcomes: string[];
  route: RoutePath;
  image: string;
  accessType: 'Open Membership' | 'Application Based' | 'Invite-Only Peer Track';
}

export const INITIATIVES: Initiative[] = [
  {
    id: 'core-student-community',
    number: '01',
    name: 'Core Student Community',
    pillar: 'Lead',
    motif: 'campus',
    summary: 'The pan-India undergraduate and postgraduate student network anchoring campus leadership and peer growth.',
    fullDescription:
      'InteractUp’s foundational youth community unites 6,000+ students across 45+ campuses. Members participate in weekly debates, leadership tracks, peer mentorship, and national competitions guided by the philosophy of Development & Happiness.',
    audience: 'College & University Students',
    cadence: 'Continuous · Weekly Sessions',
    eligibility: 'Open to currently enrolled university students across all disciplines.',
    outcomes: ['Structured peer accountability', 'Campus chapter eligibility', 'National competition priority'],
    route: '/students',
    image: MEDIA_ASSETS.debateForum,
    accessType: 'Open Membership',
  },
  {
    id: 'interactup-professionals',
    number: '02',
    name: 'InteractUp Professionals',
    pillar: 'Collaborate',
    motif: 'briefcase',
    summary: 'Executive communication, cross-industry referrals, and leadership exchanges for working professionals.',
    fullDescription:
      'Designed for early-career specialists, managers, and domain leaders who continue sharpening executive presence while mentoring emerging student builders. Includes curated roundtables, referral exchanges, and Career Vault access.',
    audience: 'Working Professionals & Alumni',
    cadence: 'Bi-weekly Executive Forums',
    eligibility: 'Graduates and working professionals across corporate, startup, and policy tracks.',
    outcomes: ['High-trust peer boardroom', 'Referral & hiring network', 'Mentorship contribution'],
    route: '/professionals',
    image: MEDIA_ASSETS.mentorshipLounge,
    accessType: 'Application Based',
  },
  {
    id: 'fluency-weekend-sessions',
    number: '03',
    name: 'Fluency & Weekend Sessions',
    pillar: 'Learn',
    motif: 'microphone',
    summary: 'Progressive live speaking batches covering Turncoat debates, extempore battles, JAM, and structured articulation.',
    fullDescription:
      'InteractUp’s signature communication engine removes stage anxiety through low-ego, high-feedback weekend cohorts. Participants rotate through Just-A-Minute (JAM), Turncoat debates, impromptu drills, and rapid scorecard diagnostics.',
    audience: 'Students & Early Professionals',
    cadence: 'Every Saturday & Sunday',
    eligibility: 'Open to all active InteractUp members — beginners and experienced speakers alike.',
    outcomes: ['Measurable pace & clarity gains', 'Certificate streak progression', 'Elimination of filler-word habits'],
    route: '/communication',
    image: MEDIA_ASSETS.warmAcousticStudio,
    accessType: 'Open Membership',
  },
  {
    id: 'mind-nutrients',
    number: '04',
    name: 'Mind Nutrients',
    pillar: 'Learn',
    motif: 'books',
    summary: 'An invite-only peer-learning program focused on hard skills: financial valuations, applied AI tools, and business strategy.',
    fullDescription:
      'Mind Nutrients deepens intellectual rigor beyond soft skills. Curated cohorts dissect real-world financial models, emerging AI toolchains, competitive strategy tear-downs, and decision-making frameworks led by high-performing peers.',
    audience: 'High-Commitment Active Members',
    cadence: 'Curated Cohort Sprints',
    eligibility: 'Invite-only or nomination based on consistent participation and streak milestones.',
    outcomes: ['Applied financial & valuation literacy', 'Practical AI workflow fluency', 'Case-study analytical briefs'],
    route: '/mind-nutrients',
    image: MEDIA_ASSETS.warmLibrary,
    accessType: 'Invite-Only Peer Track',
  },
  {
    id: 'live-projects',
    number: '05',
    name: 'Live Projects',
    pillar: 'Build',
    motif: 'layers',
    summary: 'Real-world industry briefs, market sprints, and university immersion challenges with measurable deliverables.',
    fullDescription:
      'Bridge academic theory with field execution. Multidisciplinary student teams tackle authentic problem statements—ranging from market research and GTM strategy to operational audits—receiving structured review and verified proof of work.',
    audience: 'Students & Emerging Analysts',
    cadence: '4 to 8 Week Execution Sprints',
    eligibility: 'Application and skill-fit screening per project brief.',
    outcomes: ['Verified portfolio deliverables', 'Direct industry problem solving', 'Team leadership experience'],
    route: '/opportunities',
    image: MEDIA_ASSETS.buildersWorkshop,
    accessType: 'Application Based',
  },
  {
    id: 'inspiretalk',
    number: '06',
    name: 'InspireTalk',
    pillar: 'Lead',
    motif: 'stage',
    summary: 'Flagship leadership speaker series uniting industry veterans, VPs, and founders to share unfiltered execution playbooks.',
    fullDescription:
      'InspireTalk moves beyond generic motivational speeches. Senior leaders unpack real career inflection points, organizational failures, and decision heuristics in intimate Q&A sessions hosted live for the InteractUp ecosystem.',
    audience: 'All Ecosystem Members',
    cadence: 'Monthly Flagship Showcases',
    eligibility: 'Open to all registered InteractUp community members and partner campuses.',
    outcomes: ['Direct Q&A with senior leaders', 'Industry career clarity', 'Leadership playbooks'],
    route: '/community',
    image: MEDIA_ASSETS.speakingStage,
    accessType: 'Open Membership',
  },
  {
    id: 'theatre-group',
    number: '07',
    name: 'Theatre Group',
    pillar: 'Learn',
    motif: 'theatre',
    summary: 'Expressive performance, storytelling, mock press, and improv theatre to dismantle stage fear and unlock presence.',
    fullDescription:
      'Confidence lives in voice modulation, posture, and emotional range. The Theatre Group blends improvisation, dramatic storytelling, and mock-press simulations so members command rooms with poise and authenticity.',
    audience: 'Students & Creative Communicators',
    cadence: 'Weekly Workshop Rehearsals',
    eligibility: 'Open to all members—no prior acting experience required.',
    outcomes: ['Vocal projection & body language', 'Executive storytelling presence', 'Creative improvisation agility'],
    route: '/communication',
    image: MEDIA_ASSETS.speakingStage,
    accessType: 'Open Membership',
  },
  {
    id: 'linkedin-personal-branding',
    number: '08',
    name: 'LinkedIn Personal Branding',
    pillar: 'Learn',
    motif: 'portfolio',
    summary: 'Structured writing bootcamps, positioning frameworks, and proof-of-work portfolios for digital credibility.',
    fullDescription:
      'Turn quiet achievements into credible public proof. Members craft crisp positioning headlines, structured commentary, and project narratives that attract recruiters, mentors, and collaborators without vanity gimmicks.',
    audience: 'Students & Working Professionals',
    cadence: 'Guided Bootcamps & Peer Audits',
    eligibility: 'Open to active members building career visibility.',
    outcomes: ['Sharpened executive profile', 'Consistent thought-leadership cadence', 'Portfolio-ready case writing'],
    route: '/students',
    image: MEDIA_ASSETS.mentorshipLounge,
    accessType: 'Open Membership',
  },
  {
    id: 'blueprint-syndicate',
    number: '09',
    name: 'Blueprint Syndicate',
    pillar: 'Build',
    motif: 'prototype',
    summary: 'InteractUp’s innovation and entrepreneurship incubator arm where builders design business models and prototype concepts.',
    fullDescription:
      'Blueprint Syndicate guides ambitious youth from raw problem discovery to validated prototypes. Teams work through structured business model design, user interviews, product teardowns, and demo-day critiques.',
    audience: 'Student Founders & Product Builders',
    cadence: 'Cohort-Based Incubation Cycles',
    eligibility: 'Application with problem statement or builder skill profile.',
    outcomes: ['Validated venture blueprint', 'Co-founder team formation', 'Prototype & pitch readiness'],
    route: '/entrepreneurship',
    image: MEDIA_ASSETS.buildersWorkshop,
    accessType: 'Application Based',
  },
  {
    id: 'startup-group',
    number: '10',
    name: 'Start-Up Group',
    pillar: 'Build',
    motif: 'rocket',
    summary: 'Founder ecosystem connecting early-stage startups and student entrepreneurs with pitch arenas and operator mentors.',
    fullDescription:
      'For teams moving from blueprint into execution, the Start-Up Group provides founder peer circles, structured pitch dry runs, early-adopter campus testing, and warm introductions to experienced operators.',
    audience: 'Early-Stage Founders & Operators',
    cadence: 'Bi-weekly Founder Circles & Pitch Days',
    eligibility: 'Founders with active prototypes, MVPs, or early revenue traction.',
    outcomes: ['Structured investor-style pitch feedback', 'Campus beta-testing channels', 'Peer founder accountability'],
    route: '/entrepreneurship',
    image: MEDIA_ASSETS.buildersWorkshop,
    accessType: 'Application Based',
  },
  {
    id: 'connect-circle',
    number: '11',
    name: 'Connect Circle',
    pillar: 'Collaborate',
    motif: 'circle',
    summary: 'Supportive peer and wellness circles designed to build authentic friendships and counterbalance academic or career stress.',
    fullDescription:
      'Rooted in InteractUp’s Development & Happiness philosophy, Connect Circle creates safe, small-group conversations where students and professionals share candidly, combat isolation, and form enduring friendships.',
    audience: 'All Community Members',
    cadence: 'Weekly Small-Group Circles',
    eligibility: 'Open to all InteractUp members seeking meaningful human connection.',
    outcomes: ['Stress resilience & belonging', 'Cross-campus genuine friendships', 'Reflective mental wellness habits'],
    route: '/community',
    image: MEDIA_ASSETS.mentorshipLounge,
    accessType: 'Open Membership',
  },
  {
    id: 'interactup-social',
    number: '12',
    name: 'InteractUp Social',
    pillar: 'Create Impact',
    motif: 'heart',
    summary: 'The grassroots social welfare and community-care division driving educational support and civic initiatives.',
    fullDescription:
      'InteractUp Social channels youth energy into tangible neighborhood impact—from foundational literacy and communication workshops in local schools to community drives and micro-volunteering missions.',
    audience: 'Student Volunteers & Local Chapters',
    cadence: 'Monthly Drives & Impact in 15 Missions',
    eligibility: 'Open to all members committed to ethical, respectful civic participation.',
    outcomes: ['Direct educational mentorship', 'Verified volunteering hours', 'Grassroots leadership maturity'],
    route: '/social-impact',
    image: MEDIA_ASSETS.socialImpact,
    accessType: 'Open Membership',
  },
  {
    id: 'interactup-international',
    number: '13',
    name: 'InteractUp International',
    pillar: 'Create Impact',
    motif: 'globe',
    summary: 'Global networking infrastructure connecting youth leaders, international delegations, and cross-border exchanges.',
    fullDescription:
      'Extending InteractUp beyond national boundaries, InteractUp International curates cross-cultural speaking forums, international student delegations, and global peer cohorts that prepare members for international arenas.',
    audience: 'Global Youth & National Delegates',
    cadence: 'Quarterly International Forums',
    eligibility: 'Open to active InteractUp members and international partner students.',
    outcomes: ['Cross-cultural communication fluency', 'Global peer network', 'International delegation readiness'],
    route: '/international',
    image: MEDIA_ASSETS.portalCampus,
    accessType: 'Application Based',
  },
];

export interface OpportunityItem {
  id: string;
  title: string;
  category: 'Competition' | 'Live Project' | 'Leadership' | 'Fellowship' | 'Speaking' | 'Global';
  initiative: string;
  pillar: RootsPillar;
  deadline: string;
  isoDate: string;
  timeCommitment: '2–3 hrs/week' | '4–6 hrs/week' | 'Weekend Event' | '15–60 mins';
  eligibility: string;
  skills: string[];
  summary: string;
  mode: 'Online' | 'Hybrid / Campus' | 'Pan-India';
  officialUrl: string;
  isPrototypeListing?: boolean;
}

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'signal-national-thinking',
    title: 'Signal — National Critical Thinking & Debate Arena',
    category: 'Competition',
    initiative: 'Core Student Community',
    pillar: 'Lead',
    deadline: 'Rolling Cohort Registration',
    isoDate: '2026-12-28',
    timeCommitment: 'Weekend Event',
    eligibility: 'Undergraduate & postgraduate students across recognized institutions',
    skills: ['Critical Thinking', 'Public Speaking', 'Structured Debate'],
    summary:
      'InteractUp’s flagship national-level critical thinking and debate showcase testing structured argumentation, impromptu clarity, and rebuttal precision.',
    mode: 'Pan-India',
    officialUrl: OFFICIAL_LINKS.competitions,
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Innovation & Digital Showcase',
    category: 'Competition',
    initiative: 'Blueprint Syndicate',
    pillar: 'Build',
    deadline: 'Active Cycle',
    isoDate: '2026-12-22',
    timeCommitment: '4–6 hrs/week',
    eligibility: 'Student builders, designers, product thinkers, and developers',
    skills: ['Product Design', 'Engineering', 'Strategy'],
    summary:
      'National builder challenge solving real-world digital, ecosystem, and organizational design problems with live review.',
    mode: 'Online',
    officialUrl: OFFICIAL_LINKS.competitions,
  },
  {
    id: 'weekend-fluency-cohort',
    title: 'Fluency & Weekend Speaking Cohort — Next Intake',
    category: 'Speaking',
    initiative: 'Fluency & Weekend Sessions',
    pillar: 'Learn',
    deadline: 'Every Friday 6:00 PM IST',
    isoDate: '2026-12-18',
    timeCommitment: '2–3 hrs/week',
    eligibility: 'Open to all registered InteractUp students and early professionals',
    skills: ['Communication', 'Extempore', 'Stage Confidence'],
    summary:
      'Join structured weekend JAM, Turncoat debate, and vocal clarity drills with live peer scorecard reviews and certificate streak tracking.',
    mode: 'Online',
    officialUrl: OFFICIAL_LINKS.speakerBooth,
  },
  {
    id: 'campus-chapter-lead',
    title: 'Official InteractUp Campus Chapter Founding Lead',
    category: 'Leadership',
    initiative: 'Core Student Community',
    pillar: 'Lead',
    deadline: 'Spring Semester Intake',
    isoDate: '2027-01-15',
    timeCommitment: '4–6 hrs/week',
    eligibility: 'Enrolled college students with institutional coordination readiness',
    skills: ['Community Leadership', 'Event Execution', 'Campus Partnerships'],
    summary:
      'Establish an official InteractUp chapter on your university campus, host speaking arenas, and coordinate immersion collaborations.',
    mode: 'Hybrid / Campus',
    officialUrl: OFFICIAL_LINKS.immersion,
  },
  {
    id: 'live-project-market-sprint',
    title: 'Live Industry Project — Consumer Research & Field Audit Sprint',
    category: 'Live Project',
    initiative: 'Live Projects',
    pillar: 'Build',
    deadline: 'Next Cohort Screening',
    isoDate: '2027-01-08',
    timeCommitment: '4–6 hrs/week',
    eligibility: 'Active InteractUp members with analytical or research interest',
    skills: ['Market Research', 'Business Strategy', 'Data Synthesis'],
    summary:
      'Collaborate in cross-campus teams on structured field research, competitive audits, and executive presentation decks.',
    mode: 'Online',
    officialUrl: OFFICIAL_LINKS.collaborations,
    isPrototypeListing: true,
  },
  {
    id: 'mind-nutrients-nomination',
    title: 'Mind Nutrients — Valuation & Applied AI Peer Track',
    category: 'Fellowship',
    initiative: 'Mind Nutrients',
    pillar: 'Learn',
    deadline: 'Invite-Only / Streak Nomination',
    isoDate: '2027-01-12',
    timeCommitment: '2–3 hrs/week',
    eligibility: 'Invite-only: requires active community contribution or 4-week session streak',
    skills: ['Financial Valuation', 'Applied AI', 'Strategy'],
    summary:
      'Small-group technical peer-learning track dissecting real company valuations, modern AI workflows, and executive decision memos.',
    mode: 'Online',
    officialUrl: OFFICIAL_LINKS.mindNutrients,
  },
  {
    id: 'global-delegation-pathway',
    title: 'InteractUp International — Cross-Border Dialogue Fellowship',
    category: 'Global',
    initiative: 'InteractUp International',
    pillar: 'Create Impact',
    deadline: 'Quarterly Selection',
    isoDate: '2027-02-01',
    timeCommitment: '2–3 hrs/week',
    eligibility: 'Active InteractUp members with demonstrated speaking or community contribution',
    skills: ['Global Diplomacy', 'Public Speaking', 'Cross-Cultural Leadership'],
    summary:
      'Represent youth perspectives in international roundtables, global peer forums, and cross-border collaborative exchanges.',
    mode: 'Online',
    officialUrl: OFFICIAL_LINKS.initiatives,
    isPrototypeListing: true,
  },
  {
    id: 'social-impact-mentors',
    title: 'InteractUp Social — School Communication Mentorship Drive',
    category: 'Leadership',
    initiative: 'InteractUp Social',
    pillar: 'Create Impact',
    deadline: 'Open Rolling Volunteers',
    isoDate: '2026-12-20',
    timeCommitment: '15–60 mins',
    eligibility: 'All InteractUp members committed to community educational outreach',
    skills: ['Mentoring', 'Empathy', 'Teaching'],
    summary:
      'Facilitate foundational English fluency, confidence games, and career curiosity workshops for local school learners.',
    mode: 'Hybrid / Campus',
    officialUrl: OFFICIAL_LINKS.membership,
  },
];

export interface CommitteeCircle {
  id: string;
  circleName: string;
  mandate: string;
  focusAreas: string[];
  openTenureTrack: string;
  prototypeNote: string;
}

export const COMMITTEE_CIRCLES: CommitteeCircle[] = [
  {
    id: 'core-admin',
    circleName: 'Core Administrative Circle',
    mandate: 'Guides national ecosystem direction, ethical governance, and the Development & Happiness charter across all initiatives.',
    focusAreas: ['Strategic Governance', 'NGO Compliance & Charter', 'Cross-Initiative Alignment'],
    openTenureTrack: 'Senior Member Elevation',
    prototypeNote: 'Official individual leadership roster is published directly on interactup.in.',
  },
  {
    id: 'speaking-debate',
    circleName: 'Speaking & Debate Operations Committee',
    mandate: 'Curates weekly Fluency cohorts, Turncoat debate formats, Theatre workshops, and national showcases like Signal.',
    focusAreas: ['Weekend Batch Moderation', 'Scorecard Calibration', 'National Competition Design'],
    openTenureTrack: 'Moderator & Evaluator Tenure',
    prototypeNote: 'Prototype structural directory reflecting public InteractUp committee architecture.',
  },
  {
    id: 'campus-chapters',
    circleName: 'Institutional & Campus Collaborations Committee',
    mandate: 'Partners with universities across India to launch official college chapters and experiential immersion programs.',
    focusAreas: ['45+ Campus Chapters', 'University Immersion Design', 'Student Delegations'],
    openTenureTrack: 'Campus Coordinator Track',
    prototypeNote: 'Official chapter contact routing is coordinated via interactup.in.',
  },
  {
    id: 'projects-rd',
    circleName: 'Live Projects & Student-Support R&D Committee',
    mandate: 'Structures real-world project audits, corporate research sprints, and Mind Nutrients curriculum curation.',
    focusAreas: ['Live Project Scoping', 'Corporate Audit Execution', 'Hard-Skill R&D'],
    openTenureTrack: 'Project Lead & Analyst Track',
    prototypeNote: 'Prototype structural directory reflecting public InteractUp committee architecture.',
  },
  {
    id: 'entrepreneurship-incubator',
    circleName: 'Blueprint Syndicate & Venture Committee',
    mandate: 'Supports early-stage student founders through incubation sprints, pitch dry runs, and co-founder matching.',
    focusAreas: ['Blueprint Incubation', 'Start-Up Group Pitch Days', 'Operator Mentorship'],
    openTenureTrack: 'Venture Fellow Track',
    prototypeNote: 'Applications routed via Centralized Application Portal.',
  },
  {
    id: 'social-wellness',
    circleName: 'Social Welfare & Connect Circle Committee',
    mandate: 'Stewards grassroots educational drives under InteractUp Social and weekly peer-wellness Connect Circles.',
    focusAreas: ['School Outreach', 'Connect Circle Facilitation', 'Volunteer Recognition'],
    openTenureTrack: 'Community Care Facilitator',
    prototypeNote: 'Open volunteer onboarding through Membership Portal.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Speaking' | 'Builders' | 'Campuses' | 'Mentorship' | 'Social Impact';
  initiative: string;
  caption: string;
  story: string;
  image: string;
  editorialNote: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-speaking',
    title: 'Commanding the Auditorium',
    category: 'Speaking',
    initiative: 'InspireTalk & Fluency Showcases',
    caption: 'Overcoming stage anxiety through progressive live speaking formats and supportive peer scorecards.',
    story:
      'Across 120+ speaking and debate showcases, InteractUp replaces fear of judgment with structured cadence—moving students from 30-second diagnostic drills to full-stage Turncoat debates and InspireTalk moderation.',
    image: MEDIA_ASSETS.speakingStage,
    editorialNote: 'Illustrative editorial visualization representing InteractUp speaking showcases.',
  },
  {
    id: 'gal-builders',
    title: 'From Concept to Prototype',
    category: 'Builders',
    initiative: 'Blueprint Syndicate & Live Projects',
    caption: 'Multidisciplinary student teams translating classroom theory into working prototypes and real business briefs.',
    story:
      'Inside Blueprint Syndicate and Live Projects, engineers, designers, and business students stress-test real problem statements—shipping research audits, MVPs, and venture blueprints.',
    image: MEDIA_ASSETS.buildersWorkshop,
    editorialNote: 'Illustrative editorial visualization representing InteractUp builder sprints.',
  },
  {
    id: 'gal-debate',
    title: 'Structured Campus Dialogue',
    category: 'Campuses',
    initiative: 'Core Student Community',
    caption: 'High-trust debate roundtables across 45+ partner university campuses.',
    story:
      'Whether preparing for Signal national debates or weekly chapter roundtables, members practice listening sharply, defending positions with evidence, and pivoting gracefully under pressure.',
    image: MEDIA_ASSETS.debateForum,
    editorialNote: 'Illustrative editorial visualization representing campus debate roundtables.',
  },
  {
    id: 'gal-mentorship',
    title: 'Intergenerational Mentorship',
    category: 'Mentorship',
    initiative: 'InteractUp Professionals & Connect Circle',
    caption: 'Candid career guidance and peer-wellness conversations uniting professionals and emerging leaders.',
    story:
      'InteractUp Professionals and Connect Circle create spaces where career ambitions meet human honesty—pairing referral readiness with genuine belonging.',
    image: MEDIA_ASSETS.mentorshipLounge,
    editorialNote: 'Illustrative editorial visualization representing professional mentorship forums.',
  },
  {
    id: 'gal-social',
    title: 'Community Care in Practice',
    category: 'Social Impact',
    initiative: 'InteractUp Social',
    caption: 'Student volunteers facilitating foundational learning and confidence workshops for younger learners.',
    story:
      'Leadership is incomplete without service. InteractUp Social translates communication and mentorship skills directly into local school support and civic awareness.',
    image: MEDIA_ASSETS.socialImpact,
    editorialNote: 'Illustrative editorial visualization representing grassroots educational outreach.',
  },
  {
    id: 'gal-campus-vista',
    title: 'Campus of Tomorrow',
    category: 'Campuses',
    initiative: 'University Immersion & Chapters',
    caption: 'Reimagining campuses as connected hubs of real-world execution and human potential.',
    story:
      'Through multi-day immersion programs and permanent student chapters, InteractUp equips universities with practical soft-skill, research, and leadership infrastructure.',
    image: MEDIA_ASSETS.portalCampus,
    editorialNote: 'Architectural visualization of the InteractUp ROOTS campus horizon.',
  },
];

export interface AnnouncementItem {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  route: RoutePath;
}

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    date: 'Active Cycle',
    tag: 'National Showcase',
    title: 'Weekend Fluency & Turncoat Debate Batches Open for New Members',
    summary: 'Complete your 30-Second Speaker Booth diagnostic and join the next weekend cohort to begin your Certificate Streak.',
    route: '/communication',
  },
  {
    id: 'ann-2',
    date: 'Institutional Track',
    tag: 'Campus Chapters',
    title: 'Partner Universities Can Now Configure Custom Immersion Blueprints',
    summary: 'Use the Campus Experience Builder to assemble speaking, live project, and entrepreneurship modules for your semester calendar.',
    route: '/colleges',
  },
  {
    id: 'ann-3',
    date: 'Peer Learning',
    tag: 'Mind Nutrients',
    title: 'Invite-Only Valuations & Applied AI Peer Sprints — Nomination Criteria Updated',
    summary: 'Active members maintaining a 4-week session streak or completing a Live Project sprint qualify for Mind Nutrients consideration.',
    route: '/mind-nutrients',
  },
];

export interface MicroMission {
  id: string;
  duration: 15 | 30 | 60;
  title: string;
  domain: string;
  description: string;
  deliverable: string;
}

export const IMPACT_IN_15_MISSIONS: MicroMission[] = [
  {
    id: 'm-15-1',
    duration: 15,
    title: 'Record a 2-Minute Confidence Tip for First-Year Speakers',
    domain: 'Peer Mentorship',
    description: 'Share one practical habit that helped you overcome hesitation in group discussions or classroom presentations.',
    deliverable: 'Structured 150-word peer guide added to Career Vault tips',
  },
  {
    id: 'm-15-2',
    duration: 15,
    title: 'Proofread a Student Resume Summary',
    domain: 'Career Readiness',
    description: 'Review an anonymized student headline and bullet point for clarity, action verbs, and measurable outcomes.',
    deliverable: '3 actionable clarity edits logged in Proof of Potential',
  },
  {
    id: 'm-30-1',
    duration: 30,
    title: 'Design a 5-Prompt Vocabulary Warmup for School Learners',
    domain: 'InteractUp Social',
    description: 'Create an accessible conversational exercise sheet for weekend school communication workshops.',
    deliverable: 'Printable 1-page interactive exercise card',
  },
  {
    id: 'm-30-2',
    duration: 30,
    title: 'Evaluate Two 30-Second Speaking Submissions',
    domain: 'Fluency Support',
    description: 'Provide encouraging, rubric-based feedback on pace, opening hook, and vocal clarity for new community members.',
    deliverable: '2 completed peer rubric reviews',
  },
  {
    id: 'm-60-1',
    duration: 60,
    title: 'Host a Mini Connect Circle Listening Table',
    domain: 'Development & Happiness',
    description: 'Facilitate a structured 60-minute small-group reflection session with 4–6 peers using InteractUp conversation prompts.',
    deliverable: 'Session reflection summary & attendance milestone',
  },
  {
    id: 'm-60-2',
    duration: 60,
    title: 'Conduct a Local School Spoken-English Activity Hour',
    domain: 'Grassroots Outreach',
    description: 'Lead interactive storytelling and confidence games for middle-school students with your campus volunteer pair.',
    deliverable: 'Verified 1-hour civic engagement log',
  },
];

export interface YouthPulsePoll {
  id: string;
  question: string;
  context: string;
  options: { id: string; label: string }[];
}

export const YOUTH_PULSE_POLLS: YouthPulsePoll[] = [
  {
    id: 'poll-1',
    question: 'Which hard-skill workshop should Mind Nutrients prioritize next quarter?',
    context: 'Community Input · Guides upcoming peer-learning sprint curation',
    options: [
      { id: 'opt-ai', label: 'Applied AI Workflows & Automation for Non-Coders' },
      { id: 'opt-val', label: 'Company Valuation & Financial Statement Analysis' },
      { id: 'opt-pm', label: 'Product Discovery, UX Research & Case Frameworks' },
      { id: 'opt-policy', label: 'Public Policy Analysis & Structured Writing' },
    ],
  },
  {
    id: 'poll-2',
    question: 'What is your biggest barrier before joining a live speaking or debate session?',
    context: 'Development & Happiness · Shapes beginner cohort onboarding',
    options: [
      { id: 'opt-fear', label: 'Fear of freezing or forgetting points mid-speech' },
      { id: 'opt-struct', label: 'Structuring arguments quickly in under 60 seconds' },
      { id: 'opt-time', label: 'Fitting weekend sessions around exam schedules' },
      { id: 'opt-eng', label: 'Comfort speaking spontaneously in English' },
    ],
  },
];

export interface CareerVaultResource {
  id: string;
  title: string;
  category: 'Speaking' | 'LinkedIn & Resume' | 'Case & Finance' | 'Entrepreneurship';
  format: string;
  summary: string;
  keyTakeaways: string[];
}

export const CAREER_VAULT_RESOURCES: CareerVaultResource[] = [
  {
    id: 'cv-1',
    title: 'The PREP Framework for 60-Second Impromptu Answers',
    category: 'Speaking',
    format: 'Playbook · 4 min read',
    summary: 'Point, Reason, Example, Point — the foundational structure used in InteractUp Fluency batches and job interviews.',
    keyTakeaways: [
      'Open with a single clear thesis sentence in the first 6 seconds.',
      'Anchor your reason with one concrete observation rather than abstract clichés.',
      'Close by looping directly back to your opening stance to avoid trailing off.',
    ],
  },
  {
    id: 'cv-2',
    title: 'Proof-of-Work LinkedIn Architecture for Students',
    category: 'LinkedIn & Resume',
    format: 'Checklist · Interactive',
    summary: 'How to structure your headline, About narrative, and Featured section around tangible projects instead of generic buzzwords.',
    keyTakeaways: [
      'Lead with what you build or research, not just your degree title.',
      'Document Live Project outcomes with scope, role, and concrete deliverables.',
      'Publish concise breakdowns of books, cases, or speaking reflections once weekly.',
    ],
  },
  {
    id: 'cv-3',
    title: 'First-Principles Valuation & Business Teardown Template',
    category: 'Case & Finance',
    format: 'Mind Nutrients Brief',
    summary: 'A clean 5-part analytical canvas to evaluate unit economics, competitive moats, and growth levers.',
    keyTakeaways: [
      'Separate revenue growth from unit-margin sustainability.',
      'Map customer acquisition channels against realistic retention timelines.',
      'Identify the single riskiest assumption in any pitch deck.',
    ],
  },
  {
    id: 'cv-4',
    title: 'Zero-to-One Campus Beta Launch Guide',
    category: 'Entrepreneurship',
    format: 'Blueprint Syndicate Guide',
    summary: 'How student founders validate prototypes across 50 real campus users before writing complex production code.',
    keyTakeaways: [
      'Interview 15 target peers about past behavior rather than hypothetical interest.',
      'Ship a manual concierge prototype inside 7 days to test willingness to return.',
      'Bring verified user insights to Start-Up Group pitch dry runs.',
    ],
  },
];
