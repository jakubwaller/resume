import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import MastodonIcon from '../components/Icon/MastodonIcon';
import StackOverflowIcon from '../components/Icon/StackOverflowIcon';
import heroImage from '../images/header.png';
import porfolioImage3 from '../images/portfolio/portfolio-3.gif';
import porfolioImage4 from '../images/portfolio/portfolio-4.gif';
import porfolioImage12 from '../images/portfolio/portfolio-12.gif';
import porfolioImage14 from '../images/portfolio/portfolio-14.gif';
import porfolioImage15 from '../images/portfolio/portfolio-15.gif';
import porfolioImage16 from '../images/portfolio/portfolio-16.gif';
import porfolioImage17 from '../images/portfolio/portfolio-17.gif';
import profilepic from '../images/profilepic.jpg';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  PressItem,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Jakub Waller',
  description: "Jakub Waller's resume website",
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Press: 'press',
  Resume: 'resume',
  Skills: 'skills',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Jakub Waller.`,
  description: (
    <>
      <p className="prose-sm text-ink-200 sm:prose-base lg:prose-lg">
        I'm a Hamburg-based{' '}
        <a
          className="font-semibold text-white underline decoration-brand-500/50 underline-offset-4 transition-colors hover:text-brand-400 hover:decoration-brand-400"
          href="https://github.com/jakubwaller">
          Lead Data Scientist
        </a>
        , working in climate, at{' '}
        <a
          className="font-semibold text-white underline decoration-emerald-500/50 underline-offset-4 transition-colors hover:text-emerald-300 hover:decoration-emerald-400"
          href="https://www.shipzero.com">
          shipzero
        </a>
        . Because there is no Planet B.
      </p>
      <p className="prose-sm text-ink-300 sm:prose-base lg:prose-lg">
        In my free time, you can catch me{' '}
        <a className="font-medium text-ink-100 hover:text-brand-400" href="https://www.strava.com/athletes/22414933">
          cycling
        </a>{' '}
        Planet A, exploring its climate in various warming scenarios (+1.5°, +2.0°…) using my{' '}
        <a className="font-medium text-ink-100 hover:text-brand-400" href="https://t.me/ProbableFuturesBot">
          Probable Futures Bot
        </a>
        , hunting Bürgeramt appointments with{' '}
        <a className="font-medium text-ink-100 hover:text-brand-400" href="https://buergerwecker.de">
          Bürgerwecker
        </a>
        , mapping which changing tables a dad can reach on{' '}
        <a className="font-medium text-ink-100 hover:text-brand-400" href="https://papamap.de">
          PapaMap
        </a>
        , reading an{' '}
        <a
          className="font-medium text-ink-100 hover:text-brand-400"
          href="https://www.goodreads.com/user/show/121850617-jakub">
          interesting book
        </a>
        , or playing the{' '}
        <a
          className="font-medium text-ink-100 hover:text-brand-400"
          href="https://open.spotify.com/album/693WL6HmksSvOJv7pEbsDt?si=ay_RBOGuQeacbq5WaDa-qA">
          guitar
        </a>
        .
      </p>
    </>
  ),
  actions: [
    {
      href: '/assets/jakubwaller_resume.pdf',
      text: 'Resume',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: (
    <p className="prose prose-sm text-zinc-300 sm:prose-base">
      For the past 2+ years I've been at{' '}
      <a className="font-semibold text-zinc-100 hover:text-orange-400" href="https://www.shipzero.com">
        shipzero
      </a>
      , now as Lead Data Scientist, helping decarbonise global supply chains — building emission models, ML pipelines
      and data products that turn messy logistics data into actionable carbon insights. Because there is no Planet B.
      <br></br>
      <br></br>
      Before that, I spent five years at Qimia GmbH on a wide range of Data Science, Machine Learning and Data
      Engineering projects, then took a year off to travel around our beautiful Planet A. That trip is what convinced me
      to dedicate the rest of my career to climate and data.
      <br></br>
      <br></br>I graduated from the Czech Technical University in Prague with a master's thesis on time series
      classification using artificial neural networks, with exchange semesters at the University of Waterloo (Canada)
      and TalTech (Estonia). Earlier roles include Mibcon a.s. (SAP portal apps in Java/AngularJS) and bioinformatics
      work at the National Institute of Public Health.
    </p>
  ),
  aboutItems: [
    {label: 'Location', text: <>Hamburg, Germany</>, Icon: MapIcon},
    {label: 'Nationality', text: <>Czech &amp; German</>, Icon: FlagIcon},
    {label: 'Interests', text: <>Cycling, books, music</>, Icon: SparklesIcon},
    {
      label: 'Study',
      text: (
        <>
          Czech Technical University of Prague,<br></br>University of Waterloo,<br></br>TalTech – Tallinn University of
          Technology
        </>
      ),
      Icon: AcademicCapIcon,
    },
    {label: 'Employment', text: <>shipzero (2+ years)</>, Icon: BuildingOffice2Icon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Spoken languages',
    skills: [
      {
        name: 'Czech',
        level: 10,
      },
      {
        name: 'English',
        level: 9,
      },
      {
        name: 'German',
        level: 8,
      },
    ],
  },
  {
    name: 'Data Science',
    skills: [
      {
        name: 'Python',
        level: 9,
      },
      {
        name: 'SQL',
        level: 9,
      },
      {
        name: 'Spark',
        level: 9,
      },
    ],
  },
  {
    name: 'Machine Learning',
    skills: [
      {
        name: 'XGBoost',
        level: 9,
      },
      {
        name: 'scikit-learn',
        level: 9,
      },
      {
        name: 'Metaflow+MLflow',
        level: 7,
      },
    ],
  },
  {
    name: 'Cloud',
    skills: [
      {
        name: 'AWS',
        level: 9,
      },
      {
        name: 'Azure',
        level: 9,
      },
      {
        name: 'GCP',
        level: 8,
      },
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'PapaMap',
    description:
      'A map of over 26,000 places across 49 countries with a baby changing table, colored by whether a dad can actually reach it: green means an accessible room, red means women’s room only, grey means nobody has recorded which room yet. Grey pins can be answered right in the popup — sign in with OpenStreetMap and it writes the edit for you — or deep-link to MapComplete for a fuller edit. 32 languages, rebuilt nightly from OSM on a self-hosted VPS. iOS and Android apps, live on the App Store and Google Play.',
    url: 'https://papamap.de',
    image: porfolioImage12,
  },
  {
    title: 'Bürgerwecker',
    description:
      'A free email service that watches appointment booking sites in 30 German cities (Bürgerbüro, Ausländerbehörde, KFZ-Zulassung and more) and notifies you the moment a matching slot opens up. Self-hosted on a small VPS with Flask, a Python poller and Docker Compose — no accounts, no tracking, no ads. Also an iOS and Android app with push alerts, live on the App Store and Google Play.',
    url: 'https://buergerwecker.de',
    image: porfolioImage3,
  },
  {
    title: 'Dopivatel',
    description:
      'A pub-conquest game for groups of friends: check in drinks at pubs (alcohol-free ones count too; small beers and shots count as half or less, at most ten per person per pub per evening) and your team conquers pubs and whole cadastral territories on a map of Czechia. Pubs come from OpenStreetMap, taps from Zapfkompass. An in-app LLM assistant answers @bot mentions in the chat and triages player feedback, with a small yes/no classifier deciding when to reply, rate-limited. Web, iPhone app on the App Store, Android app in beta on Google Play.',
    url: 'https://dopivatel.cz',
    image: porfolioImage17,
  },
  {
    title: 'Bundesschnitt',
    description:
      'Germany in maps and numbers, district by district: all 400 districts compared with the national average — the Bundesschnitt — on nine indicators from the official statistics, with the source under every value. District profiles, rankings with CSV downloads, a Europe comparison and a weekly page of new figures, also posted as chart cards and short videos on Instagram, Facebook and Bluesky. German and English, a static site on a self-hosted VPS, no tracking.',
    url: 'https://bundesschnitt.de',
    image: porfolioImage16,
  },
  {
    title: 'Zapfkompass',
    description:
      'A map of German, Austrian and Czech drinking venues, filterable by draft beer brand and serving type (Fassbier/Tankbier). Every pub, bar and Biergarten in all three countries shows up as at least a clickable gray dot via OpenStreetMap; the famous Czech tankovnas are seeded as curated tank entries. Community submissions land on a human-curated core, refreshed nightly on a self-hosted VPS.',
    url: 'https://zapfkompass.de',
    image: porfolioImage14,
  },
  {
    title: 'Wattif',
    description:
      'Ask what-if of your own ride data. A local command-line tool that reads Garmin FIT files, estimates power from speed, gradient and air density, corrects every ride for the wind you actually rode through, and answers two questions without a power meter: what would make you faster, and are you actually getting fitter. Within-ride A/B tests compare equipment or riding position with honest error bars. No server, no account, no telemetry.',
    url: 'https://wattif.jakubwaller.eu',
    image: porfolioImage15,
  },
  {
    title: 'Probable Futures Bot',
    description:
      'Probable Futures Bot is a Telegram Bot that is connected to the Probable Futures API and sends Probable Future scenarios for either an address or a location.',
    url: 'https://github.com/jakubwaller/probable-futures-bot',
    image: porfolioImage4,
  },
];

/**
 * Press section
 */
export const pressItems: PressItem[] = [
  {
    outlet: 'NDR.de · tagesschau.de',
    date: '23 Oct 2026',
    title: 'Karten-App erleichtert Vätern das Finden von Wickeltischen',
    project: 'PapaMap',
    url: 'https://www.ndr.de/nachrichten/hamburg/Artikelvorlage-HH,papamap-100.html',
  },
  {
    outlet: 'NDR Hamburg Journal',
    date: '19 Oct 2026',
    title: 'Hamburg Morgen: „Papamap“ führt Väter zu Wickeltischen',
    project: 'PapaMap',
    url: 'https://www.ndr.de/fernsehen/sendungen/hamburg_journal/hamburg-morgen-papamap-fuehrt-vaeter-zu-wickeltischen,hamj-15692.html',
    kind: 'TV',
  },
  {
    outlet: 'Caroline Criado Perez',
    date: '14 Sep 2026',
    title: 'The Male Menopause',
    project: 'PapaMap',
    url: 'https://newsletter.carolinecriadoperez.com/p/the-male-menopause',
    kind: 'Newsletter',
    note: 'A mention by the author of Invisible Women, the book that got PapaMap started.',
  },
  {
    outlet: 'Hamburger Abendblatt',
    date: '10 Sep 2026',
    title: 'Kaum Wickeltische für Väter in Hamburg: „Als wären Frauen die Nummer-eins-Eltern“',
    project: 'PapaMap',
    url: 'https://www.abendblatt.de/hamburg/eimsbuettel/article413082451/kaum-wickeltische-fuer-vaeter-in-hamburg-als-waeren-frauen-die-nummer-eins-eltern.html',
    note: 'In print on 11 Sep 2026, also in the Bergedorfer Zeitung.',
    paywall: true,
  },
  {
    outlet: 'Hamburger Abendblatt',
    date: '11 Sep 2026',
    title: 'Hamburger startet Wickeltisch-Karte für Väter – gut gemacht! Ein Kommentar',
    project: 'PapaMap',
    url: 'https://www.abendblatt.de/hamburg/eimsbuettel/article413112505/hamburger-startet-wickeltisch-karte-fuer-vaeter-gut-gemacht-ein-kommentar.html',
    kind: 'Commentary',
    paywall: true,
  },
  {
    outlet: 'Leipziger Zeitung (L-IZ)',
    date: '17 Jul 2026',
    title:
      'Einfacher freie Termine in den Leipziger und Dresdner Bürgerämtern finden: Der Bürgerwecker von Jakub Waller',
    project: 'Bürgerwecker',
    url: 'https://www.l-iz.de/politik/leipzig/2026/07/einfacher-freie-termine-in-den-leipziger-und-dresdner-buergeraemtern-finden-der-buergerwecker-von-jakub-waller-664613',
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: '2014-2017',
    location: 'Czech Technical University in Prague',
    title: 'Master of Science in Informatics',
    content: (
      <>
        Study Field: Knowledge Engineering
        <br></br>Main Topics: Pattern Recognition, Data Mining Algorithms, Data Preprocessing, Enterprise Data Warehouse
        Systems, Parallel Algorithms
        <br></br>Master’s Thesis: “Time Series Classification with Artificial Neural Networks” (B/1.5)
      </>
    ),
  },
  {
    date: '05/2016-09/2016',
    location: 'University of Waterloo',
    title: 'Exchange semester',
    content: <>Main topics: Artificial Intelligence, Forecasting</>,
  },
  {
    date: '08/2014-01/2015',
    location: 'TalTech – Tallinn University of Technology',
    title: 'Erasmus programme',
    content: <>Main topics: Robotics, Malware, Analysis of Programming Languages</>,
  },
  {
    date: '2011-2014',
    location: 'Czech Technical University in Prague',
    title: 'Bachelor of Science in Informatics',
    content: (
      <>
        Study Field: Computer Science
        <br></br>Main Topics: Programming Languages and Compilers, Algorithms, Operating Systems, Database Systems,
        Security, Artificial Intelligence
        <br></br>Bachelor’s Thesis: “Simulation of a Quantum Particle on a Twisted 2D Waveguide” (B/1.5)
      </>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'February 2025 — present',
    location: 'shipzero GmbH',
    title: 'Lead Data Scientist',
    content: (
      <p>
        Leading the data team. Decarbonising global supply chains: emission models, ML pipelines and data products that
        turn messy logistics data into actionable carbon insights for shippers and carriers.
      </p>
    ),
  },
  {
    date: 'January 2024 — March 2025',
    location: 'shipzero GmbH',
    title: 'Data Consultant',
    content: (
      <p>
        Building emission models, ML and data pipelines and data products on logistics data for shippers and carriers.
      </p>
    ),
  },
  {
    date: 'November 2017 - November 2022',
    location: 'Qimia GmbH',
    title: 'Data Scientist/Engineer',
    content: (
      <p>
        Working on various projects involving Data Science, Machine Learning and Data Engineering topics using a wide
        range of technologies.
      </p>
    ),
  },
  {
    date: 'February 2017 - October 2017',
    location: 'Czech Technical University in Prague',
    title: 'Research Scientist',
    content: (
      <p>
        Comparing various architectures of artificial neural networks (convolutional neural networks, long short-term
        memory neural networks, and gated recurrent units) on a set of time series classification data sets in terms of
        the ability to learn, the effectivity of the training process, and the classification performance.
      </p>
    ),
  },
  {
    date: 'March 2015 - October 2016',
    location: 'Mibcon a.s.',
    title: 'Java & JavaScript Developer',
    content: (
      <p>Programming SAP portal applications in Java, AngularJS and HTML for a web portal for ČEZ Distribuce, a.s.</p>
    ),
  },
  {
    date: 'April 2013 - October 2017',
    location: 'Charles University in Prague',
    title: 'Network Administrator',
    content: (
      <p>Maintenance of computers and other technical devices at the Institute of Immunology and Microbiology.</p>
    ),
  },
  {
    date: 'July 2013 - June 2014',
    location: 'The National Institute of Public Health',
    title: 'Bioinformatics Analyst',
    content: <p>Extracting information from rRNA using various bioinformatics software.</p>,
  },
];

export const certificates: TimelineItem[] = [
  {
    date: 'October 2023',
    location: 'LinkedIn Learning',
    title: '34 Things to Know about Carbon and Climate',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.linkedin.com/learning/certificates/ad65c2c4c6ad87bc476f8308bf3185805aa8a70071438cc6f0fde85b76a4c168?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BOfP6%2BP6RTmSyvxLP6Olcig%3D%3D"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'October 2023',
    location: 'LinkedIn Learning',
    title: 'How to Get a Job in Climate',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.linkedin.com/learning/certificates/9c290adfe6810e8beeb79a99b78df0375d6d3f0c3636c9b7a053495641d79bd1?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BOfP6%2BP6RTmSyvxLP6Olcig%3D%3D"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'October 2023',
    location: 'DeepLearning.AI',
    title: 'ChatGPT Prompt Engineering for Developers',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://learn.deeplearning.ai/chatgpt-prompt-eng"
        rel="noreferrer"
        target="_blank">
        <span>Course URL ↗</span>
      </a>
    ),
  },
  {
    date: 'November 2022',
    location: 'Kaggle',
    title: 'Data Visualization',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.kaggle.com/learn/certification/jakubwaller/data-visualization"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'July 2022',
    location: 'Coursera',
    title: 'Deploying Machine Learning Models in Production',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.coursera.org/account/accomplishments/certificate/53REXCQ5PHHX"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'July 2022',
    location: 'Coursera',
    title: 'Machine Learning Engineering for Production (MLOps)',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.coursera.org/account/accomplishments/specialization/certificate/ZM4TB7LFHRFA"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'April 2022',
    location: 'Coursera',
    title: 'Machine Learning Modeling Pipelines in Production',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.coursera.org/account/accomplishments/certificate/XST476L3DT42"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'November 2021',
    location: 'Coursera',
    title: 'Machine Learning Data Lifecycle in Production',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.coursera.org/account/accomplishments/certificate/5SGQK7P4T73Z"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'August 2021',
    location: 'Coursera',
    title: 'Introduction to Machine Learning in Production',
    content: (
      <a
        className="inline-flex items-center gap-x-2 py-2.5 text-sm text-ink-300 hover:text-brand-400 transition-colors"
        href="https://www.coursera.org/account/accomplishments/certificate/94AA8LVBEA3G"
        rel="noreferrer"
        target="_blank">
        <span className="inline-flex items-center gap-x-2">
          <ArrowDownTrayIcon className="h-4 w-4" />
          <span>Course Certificate</span>
        </span>
      </a>
    ),
  },
  {
    date: 'May 2021',
    location: 'Microsoft',
    title: 'Microsoft Certified: Azure AI Fundamentals',
    content: <>Course Certificate ID: H828-3446</>,
  },
];

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: "Let's chat!",
  description: '',
  items: [
    {
      type: ContactType.Email,
      text: 'reachout@jakubwaller.eu',
      href: 'mailto:reachout@jakubwaller.eu',
    },
    {
      type: ContactType.LinkedIn,
      text: 'jakubwaller',
      href: 'https://www.linkedin.com/in/jakubwaller/',
    },
    {
      type: ContactType.Github,
      text: 'jakubwaller',
      href: 'https://github.com/jakubwaller',
    },
    {
      type: ContactType.Instagram,
      text: '@alois_siola',
      href: 'https://www.instagram.com/alois_siola/',
    },
    {
      type: ContactType.Mastodon,
      text: '@aloissiola',
      href: 'https://hostux.social/@aloissiola',
    },
    {
      type: ContactType.Location,
      text: 'Hamburg, Germany',
      href: 'https://maps.app.goo.gl/f3yxsRpANsE8tHVa6',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/jakubwaller'},
  {label: 'Stack Overflow', Icon: StackOverflowIcon, href: 'https://stackoverflow.com/users/7844121/aloissiola'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/jakubwaller/'},
  {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/alois_siola/'},
  {label: 'Mastodon', Icon: MastodonIcon, href: 'https://hostux.social/@aloissiola'},
];
