// Edit this file to update the site. Replace placeholder LinkedIn data when available.
export const profile = {
  name: 'Harsh Chaurasiya',
  location: 'Bangalore, India',
  github: 'https://github.com/harsh6768',
  linkedin: 'https://www.linkedin.com/in/harsh6768/',
  // Shown as a copyable address on the founder design. Leave empty to hide it.
  email: 'harshchaurasiya6768@gmail.com',
  // Your personal Instagram profile URL. Leave empty to hide it.
  instagram: 'https://www.instagram.com/_harsh.chaurasiya_/',
  // YouTube channel (system design videos). Leave empty to hide it.
  youtube: 'https://www.youtube.com/@behind.thetap',
  // Résumé PDF, relative to the site root.
  resume: 'resume/Harsh_Chaurasiya_Resume.pdf',
  role: 'Founder of DevTools and Padharoji, software engineer at PhonePe',
  headline: 'Backend engineer with 5+ years in Java and distributed systems. At PhonePe I build the Ads and Engagement service, handling 60K+ requests a second. On the side I run DevTools and Padharoji.',
  about:
    'Backend developer and DevOps engineer based in Bangalore, currently at PhonePe. I build REST and event-driven APIs, payment and ride-booking flows, and the infrastructure that ships them: AWS, Docker, CI/CD and Kubernetes.',
};

// Source: LinkedIn experience and education sections.
export const experience = [
  {
    role: 'Software Engineer', company: 'PhonePe', period: 'Apr 2022 – Present · Bangalore',
    points: [
      'Designed and built a high-throughput Ads and Engagement Service handling **60K+ requests a second**, tracking ad impressions, clicks and engagement in real time.',
      'Implemented ML-driven goal-seeking strategies that lifted campaign CTR by about **15%** and cut over-delivery penalties by **20–25%**.',
      'Set up **cross-data-center replication** with SRE, using **Kafka MirrorMaker**, **Aerospike XDR** and **Apache Druid**, for highly available reporting.',
      'Tuned **Hystrix and Jetty** thread pools to **fix container OOMs** and steady JVM memory in production.',
      'Partnered with Product, Data Engineering and SRE to run **low-latency services** behind PhonePe Ads.',
    ],
    skills: 'Java, Dropwizard, Kafka, Aerospike, Apache Druid, MariaDB',
    oneLine: 'Ads and Engagement platform at 60K+ RPS, in Java, Kafka, Aerospike and Druid.',
  },
  {
    role: 'Software Engineer', company: 'EWar Games', period: 'Mar 2021 – Apr 2022 · Bangalore',
    points: [
      'Designed and implemented backend architecture for the **KYC module**.',
      'Developed the **Daily Leaderboard** feature for real-time ranking and reward distribution.',
      'Designed and implemented the **Affiliate Program** for referral-based user acquisition.',
      'Built a **WebSocket-based game server** for the 7 Up 7 Down multiplayer game, enabling real-time communication.',
      'Collaborated with cross-functional teams to deliver scalable backend features and production enhancements.',
    ],
    skills: 'JavaScript, Node.js and +3 skills',
    oneLine: 'KYC backend, a real-time leaderboard, an affiliate program and a WebSocket game server.',
  },
  {
    role: 'Software Engineer', company: 'True Tech Professionals', period: 'Jun 2020 – Mar 2021 · Panchkula, India',
    points: [
      'Developed REST APIs and backend services for **Island Point** using **Node.js and Express.js**.',
      'Built frontend components using **React.js** for business workflows.',
      'Contributed to **Reka** by integrating **ML-based word recommendations** to improve communication accessibility.',
      'Worked closely with stakeholders to deliver production-ready features.',
    ],
    skills: 'Node.js, AWS and +5 skills',
    oneLine: 'REST APIs and React front ends for Island Point, and ML word suggestions for Reka.',
  },
  {
    role: 'Intern, Backend Developer', company: 'JungleWorks', period: 'Jun 2019 – Jun 2020 · Chandigarh, India',
    points: [],
    skills: 'Node.js, AWS and +2 skills',
    oneLine: 'Backend internship: Node.js services on AWS.',
  },
  {
    role: 'Freelance Graphic Designer', company: 'Self-paced', period: 'Oct 2016 – Jan 2020',
    points: [],
    skills: '',
  },
];

export const education = [
  { school: 'Lovely Professional University', degree: 'Bachelor of Technology, Computer Engineering', period: '2016 – 2020', detail: '' },
  { school: 'Allen Career Institute', degree: 'IIT Coaching · Kota, Rajasthan', period: '2015 – 2016', detail: '' },
  { school: 'Govt. Excellence Higher Secondary School', degree: '12th, Mathematics · Satna, Madhya Pradesh', period: '2014 – 2015', detail: 'District Chess Player' },
  { school: 'Govt. Excellence Higher Secondary School', degree: '10th, High school · Satna, Madhya Pradesh', period: '2012 – 2013', detail: '' },
];

export const projects = [
  // `covers` moves a project up to a wide card in Ventures on the main design (images/<folder>/<name>.webp).
  { name: 'Instagram carousel kit', lang: 'Claude Code skill', stars: 0, live: 'https://harsh6768.github.io/instagram-carousel-kit/', desc: 'Give your AI tool a topic and pick one of 16 styles. It writes the post and makes the slides and caption, ready to upload.', url: 'https://github.com/harsh6768/instagram-carousel-kit', covers: { folder: 'carousel-kit', names: ['redpen', 'roadtrip', 'cutout', 'stack', 'headline'] } },
  { name: 'E-commerce', lang: 'Flutter', stars: 33, desc: 'Flutter e-commerce app with carousels and reusable components.', url: 'https://github.com/harsh6768/E-commerce' },
  { name: 'awesome-stripe', lang: 'JavaScript', stars: 7, desc: 'Cab-ride payments flow: moving funds to merchant accounts with Stripe.', url: 'https://github.com/harsh6768/awesome-stripe' },
  { name: 'web3-basics', lang: 'JavaScript', stars: 5, desc: 'Web3.js primer for connecting to the Ethereum blockchain.', url: 'https://github.com/harsh6768/web3-basics' },
  { name: 'ecr-deploy', lang: 'JavaScript', stars: 0, desc: 'Node service on RDS deployed as a Docker image to EC2 with CI/CD and ECR.', url: 'https://github.com/harsh6768/ecr-deploy' },
  { name: 'DevTools', lang: 'React / Vite', live: 'https://yourtoolkit.in', desc: '70 fast, browser-local utilities for JSON, encoding, HTTP, SEO, images and PDFs. No sign-up, and nothing leaves your machine.', url: 'https://github.com/harsh6768/your-dev-tool' },
];

export const skills = [
  'Node.js', 'JavaScript', 'Java', 'Python', 'Dart / Flutter', 'Dropwizard', 'Express', 'Fastify',
  'MongoDB', 'MySQL', 'MariaDB', 'Aerospike', 'Kafka', 'Apache Druid', 'Elasticsearch', 'Hystrix', 'Jetty', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Grafana', 'Stripe', 'GraphQL',
];

// The product you are building. Used by the founder design.
export const venture = {
  name: 'DevTools',
  url: 'https://yourtoolkit.in',
  domain: 'yourtoolkit.in',
  repo: 'https://github.com/harsh6768/your-dev-tool',
  tagline: 'Every small dev tool, one tab away.',
  summary:
    'Seventy browser utilities for JSON, encoding, HTTP, SEO, images, PDFs and LLM work. Everything runs in your browser, so payloads never reach a server, and there is no account to make.',
  status: 'Live and free',
  features: [
    'Workflow bundles that chain tools, like debugging an API response end to end',
    'Cheatsheets for git, curl, docker, kubectl, linux, grep and vim',
    'Favorites, recent tools and drafts saved locally in your browser',
  ],
  categories: [
    'Media & Files', 'Data & Formats', 'Encode & Security', 'Time & Math', 'Web & HTTP',
    'SEO & Links', 'DevOps & System', 'Text', 'AI & LLM',
  ],
};

// The handful of tools you would be hired for. The full list is in `skills`.
export const coreStack = ['Java', 'Dropwizard', 'Kafka', 'Aerospike', 'Apache Druid', 'JVM tuning'];

// Second product: Padharoji, for Indian weddings.
export const padharoji = {
  name: 'Padharoji',
  url: 'https://padharoji.co.in',
  domain: 'padharoji.co.in',
  instagram: 'https://www.instagram.com/padharoji.co.in/',
  tagline: 'Guests, RSVPs and hotel rooms, all in one place.',
  summary:
    'Made for Indian weddings, mehendi to vidaai. Every family gets one invite link on WhatsApp and replies in a minute: who is coming, to which function, and who needs a room. The couple sees the full picture and gives out hotel rooms in a few taps.',
  status: 'Live',
  features: [
    'One link per family: no app, no login, works on slow connections',
    'Rooms night by night, with clashes and over-bookings flagged early',
    'Headcount per function and clean rooming lists for each hotel',
  ],
  functions: ['Roka', 'Mehendi', 'Haldi', 'Sangeet', 'Baraat', 'Pheras', 'Vidaai', 'Reception'],
};

// The résumé, shown on the page exactly as it is in resume/Harsh_Chaurasiya_Resume.pdf.
// Keep this in step with the PDF.
export const resume = {
  name: 'Harsh Chaurasiya',
  title: 'Software Engineer | Backend Engineer | Java | Distributed Systems',
  contact: [
    ['Bengaluru, India'],
    ['harshchaurasiya6768@gmail.com', 'mailto:harshchaurasiya6768@gmail.com'],
    ['8305860608', 'tel:+918305860608'],
  ],
  links: [
    ['LinkedIn', 'linkedin.com/in/harsh6768', 'https://www.linkedin.com/in/harsh6768/'],
    ['GitHub', 'github.com/harsh6768', 'https://github.com/harsh6768'],
  ],
  summary:
    'Backend Software Engineer with 5+ years of experience designing and building scalable, high-performance distributed systems for consumer-facing applications. Experienced in Java, Dropwizard, Apache Kafka, MariaDB, Aerospike, and Apache Druid. Proven expertise in backend architecture, event-driven systems, JVM performance optimization, and real-time analytics.',
  experience: [
    {
      company: 'PhonePe', role: 'Software Engineer', period: 'Apr 2022 – Present', place: 'Bengaluru',
      team: 'Ads Platform & Engagement Service',
      points: [
        'Designed and built a high-throughput Ads & Engagement Service capable of processing **60K+ RPS**, enabling real-time tracking of ad impressions, clicks, and user engagement.',
        'Implemented ML-driven goal-seeking strategies that improved campaign CTR by approximately **15%** while reducing over-delivery penalties by **20–25%**.',
        'Collaborated with SRE teams to implement cross-data-center replication using Apache Kafka MirrorMaker, Aerospike XDR, and Apache Druid for highly available reporting and analytics.',
        'Partnered with Product, Data Engineering, and SRE teams to deliver reliable, low-latency backend services powering PhonePe Ads.',
        'Optimized JVM memory utilization by tuning Hystrix and Jetty thread pools, eliminating container OOM issues and improving production service stability.',
      ],
    },
    {
      company: 'EWar Games', role: 'Software Engineer', period: 'Mar 2021 – Apr 2022', place: 'Bengaluru',
      points: [
        'Designed and implemented backend architecture for the KYC module.',
        'Developed the Daily Leaderboard feature for real-time ranking and reward distribution.',
        'Designed and implemented the Affiliate Program for referral-based user acquisition.',
        'Built a WebSocket-based game server for the 7 Up 7 Down multiplayer game, enabling real-time communication.',
        'Collaborated with cross-functional teams to deliver scalable backend features and production enhancements.',
      ],
    },
    {
      company: 'True Tech Professionals', role: 'Software Engineer', period: 'Jun 2020 – Mar 2021', place: 'Panchkula',
      points: [
        'Developed REST APIs and backend services for Island Point using Node.js and Express.js.',
        'Built frontend components using React.js for business workflows.',
        'Contributed to Reka by integrating ML-based word recommendations to improve communication accessibility.',
        'Worked closely with stakeholders to deliver production-ready features.',
      ],
    },
  ],
  skills: [
    ['Languages', 'Java, SQL, JavaScript'],
    ['Backend', 'Dropwizard, REST APIs, Microservices, JDBI, Hibernate'],
    ['Messaging', 'Apache Kafka'],
    ['Databases', 'MariaDB, Aerospike'],
    ['Analytics & Search', 'Apache Druid, Lucene, Elasticsearch'],
    ['Performance', 'JVM Tuning, Hystrix, Jetty'],
    ['Tools', 'Git, Maven, Linux'],
  ],
  education: [['Bachelor of Technology (Computer Science & Engineering)', 'Lovely Professional University', '2016 – 2020']],
};
