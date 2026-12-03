const name = 'Amardeep Singh Grewal';

export const ANIMATIONS = {
    attributeName: 'data-animate',
    duration: 0.4,
    stagger: 0.1,
    easing: 'easeOut',
    transformFrom: 'translateY(50px)',
    transformTo: 'translateY(0px)',
}

export const SITE = 'https://cuckcoderr.github.io';

// URL path the site is served from. The repo is named 'portfolio', so GitHub Pages serves it
// at https://cuckcoderr.github.io/portfolio/. Use '' if you ever rename the repo to cuckcoderr.github.io.
export const BASE = '/portfolio';

export const DEFAULT_THEME = 'system';

const head = {
    title: name,
    description: `${name} is a product manager who runs 0 to 1 discovery, designs AI workflows and ships working prototypes. Open-source Android apps, a chess training web app and product internships at InMobi, Areete and DMRC.`,
    // Social preview image (shown when the link is shared). To add one: put a 1200x630 image in public/
    // (e.g. public/og.jpg) and set:  image: `${BASE}/og.jpg`,
    // Google Tag Manager container ID ('GTM-XXXXXXX') or GA4 Measurement ID ('G-XXXXXXXXXX').
    // Leave empty to disable analytics entirely.
    googleAnalyticsId: 'GTM-PB8D8RQW',
}

const navItems = [
    { label: 'Home', icon: 'material-symbols:home-outline', activeIcon: 'material-symbols:home', link: `${BASE}/#` },
    { label: 'About', icon: 'material-symbols:person-outline', activeIcon: 'material-symbols:person', link: `${BASE}/#about` },
    { label: 'Experience', icon: 'material-symbols:work-outline', activeIcon: 'material-symbols:work', link: `${BASE}/#experience` },
    { label: 'Projects', icon: 'material-symbols:rocket-launch-outline', activeIcon: 'material-symbols:rocket-launch', link: `${BASE}/#projects` },
    { label: 'Expertise', icon: 'material-symbols:psychology-outline', activeIcon: 'material-symbols:psychology', link: `${BASE}/#expertise` },
    { label: 'Contact', icon: 'material-symbols:contact-support-outline', activeIcon: 'material-symbols:contact-support', link: `${BASE}/#contact` },
];

// The email icon opens a Gmail compose window (works without a mail app installed).
// For a plain mail-app link use: 'mailto:f20220851p@alumni.bits-pilani.ac.in'
const socials = [
    { label: 'Email', description: 'f20220851p@alumni.bits-pilani.ac.in', icon: 'mdi:email-outline', activeIcon: 'mdi:email', link: 'https://mail.google.com/mail/?view=cm&fs=1&to=f20220851p@alumni.bits-pilani.ac.in&su=Hello%20Amardeep', color: 'primary' },
    { label: 'GitHub', description: 'GitHub.com/Cuckcoderr', icon: 'mdi:github', link: 'https://github.com/Cuckcoderr', color: 'secondary', asLink: true },
    { label: 'LinkedIn', description: 'LinkedIn.com/in/amardeep-singh-grewal-591555258', icon: 'mdi:linkedin', link: 'https://www.linkedin.com/in/amardeep-singh-grewal-591555258/', color: 'tertiary', asLink: true },
];

const hero = {
    id: 'hero',
    highlight: 'Hi, my name is',
    title: name,
    subtitle: 'Product Manager who ships working prototypes',
    paragraphs: [
      'I turn messy problems into products people use. I run 0 to 1 product discovery, design AI-powered workflows and go-to-market plans, and build working prototypes to test ideas fast.'
    ],
    footer: {
        icon: 'programming',
    },
};

const about = {
    id: 'about',
    header: {
        icon: 'material-symbols:person',
        title: 'About',
    },
    education: {
        header: { icon: 'mdi:school-outline', title: 'Education' },
        org: 'Birla Institute of Technology & Science, Pilani',
        degree: 'B.E. Civil Engineering',
        meta: 'Pilani · Oct 2022 to Jul 2026',
    },
    paragraphs: [
        'I am a product manager who likes to build. I have worked on product and program teams at InMobi, Areete Business Solutions and the Delhi Metro Rail Corporation, covering everything from user research and discovery to shipping workflows that people use every day.',
        'I studied Civil Engineering at BITS Pilani (2022 to 2026), but most of my time went into product work: scoping MVPs, researching users, and building prototypes with AI development tools. One prototype, a social app for offline meetups, secured Rs. 50,000 in seed funding. A food-ordering MVP I designed for our college fest drove Rs. 5L+ in revenue on day one.',
        'I care about AI features that are genuinely useful and safe: picking the right problem, designing the workflow and guardrails, and measuring whether it worked.',
        'On the side I build and open-source small apps, like <a class="link" href="https://github.com/Raaandam/LiftLog" target="_blank" rel="noopener noreferrer">LiftLog</a>, an offline workout tracker, and <a class="link" href="https://github.com/Cuckcoderr/tripwire-app-blocker" target="_blank" rel="noopener noreferrer">Tripwire</a>, a privacy-first app blocker for Android.',
    ],
};

const experience = {
    id: 'experience',
    header: {
        icon: 'material-symbols:work',
        title: 'Experience',
    },
    items: [
        {
            header: { icon: 'mdi:briefcase-outline', title: 'Product Analyst Intern' },
            org: 'InMobi',
            meta: 'Bengaluru · Aug 2025 to Dec 2025',
        },
        {
            header: { icon: 'mdi:briefcase-outline', title: 'Product Management Intern' },
            org: 'Areete Business Solutions',
            meta: 'Remote · Mar 2025 to May 2025',
        },
        {
            header: { icon: 'mdi:briefcase-outline', title: 'Project Management Intern' },
            org: 'Delhi Metro Rail Corporation (DMRC)',
            meta: 'New Delhi · May 2024 to Jul 2024',
        },
    ],
    // The resume is shown as an image at the end of this section and links to the PDF (public/resume.pdf).
    // Re-render the image after changing the PDF: see scripts/render-resume.py
    resume: {
        src: `${BASE}/resume.pdf`,
        title: 'Resume',
        downloadName: 'Amardeep-Singh-Grewal-Resume.pdf',
        lastUpdated: 'July 2026', // shown under the resume; update it when you replace the PDF
    },
};

const expertise = {
    id: 'expertise',
    header: {
        icon: 'material-symbols:psychology',
        title: 'Expertise',
    },
    items: [
        {
            header: {
                icon: 'flat-color-icons:template',
                title: 'Product strategy and discovery',
            },
            paragraphs: [
                'Leading 0 to 1 discovery with user research, pain-point mapping and competitive analysis, then turning it into MVP scope, roadmaps and PRDs. Planning go-to-market, such as a 3-phase playbook from 0 to 500K MAU with a freemium-to-subscription model.',
            ],
            skills: [
                { label: 'Figma', icon: 'logos:figma' },
                { label: 'Jira', icon: 'logos:jira' },
            ],
        },
        {
            header: {
                icon: 'flat-color-icons:services',
                title: 'AI product and workflow design',
            },
            paragraphs: [
                'Designing LLM-powered features and automations with guardrails and safety in mind, and prototyping them quickly with AI development tools.',
            ],
            skills: [
                { label: 'n8n', icon: 'logos:n8n' },
                { label: 'Claude Code', icon: 'logos:claude-icon' },
            ],
        },
        {
            header: {
                icon: 'flat-color-icons:view-details',
                title: 'Analytics and experimentation',
            },
            paragraphs: [
                'Funnel analysis, A/B testing and dashboards to find friction and check whether a change actually worked.',
            ],
            skills: [
                { label: 'Google Analytics', icon: 'logos:google-analytics' },
                { label: 'Power BI', icon: 'logos:microsoft-power-bi' },
                { label: 'Excel', icon: 'mdi:microsoft-excel' },
                { label: 'MySQL', icon: 'logos:mysql-icon' },
            ],
        },
        {
            header: {
                icon: 'flat-color-icons:support',
                title: 'Product operations',
            },
            paragraphs: [
                'Redesigning internal workflows and tooling to cut cycle times, from Salesforce opportunity flows and role hierarchies to automations that replace manual work.',
            ],
            skills: [
                { label: 'Salesforce', icon: 'logos:salesforce' },
                { label: 'n8n', icon: 'logos:n8n' },
            ],
        },
    ],
};

// NOTE: the Technologies section is currently disabled. To bring it back, uncomment the
// <Technologies> lines in src/pages/index.astro and re-add a nav item for it in `navItems`.
const technologies = {
    id:'technologies',
    header: {
        icon: 'material-symbols:satellite-alt',
        title: 'Technologies',
    },
    items: [
        {
            header: {
                icon: 'mdi:lightbulb-on-outline',
                title: 'Product and operations',
            },
            skills: [
                { label: 'Figma', icon: 'logos:figma', url: 'https://www.figma.com/' },
                { label: 'Jira', icon: 'logos:jira', url: 'https://www.atlassian.com/software/jira' },
                { label: 'Salesforce', icon: 'logos:salesforce', url: 'https://www.salesforce.com/' },
                { label: 'n8n', icon: 'logos:n8n', url: 'https://n8n.io/' },
            ]
        },
        {
            header: {
                icon: 'mdi:chart-line',
                title: 'Data and analytics',
            },
            skills: [
                { label: 'Power BI', icon: 'logos:microsoft-power-bi', url: 'https://powerbi.microsoft.com/' },
                { label: 'Excel', icon: 'mdi:microsoft-excel', url: 'https://www.microsoft.com/microsoft-365/excel' },
                { label: 'Google Analytics', icon: 'logos:google-analytics', url: 'https://marketingplatform.google.com/about/analytics/' },
                { label: 'MySQL', icon: 'logos:mysql-icon', url: 'https://www.mysql.com/' },
            ]
        },
        {
            header: {
                icon: 'mdi:tools',
                title: 'Build and ship',
            },
            skills: [
                { label: 'Claude Code', icon: 'logos:claude-icon', url: 'https://claude.com/product/claude-code' },
                { label: 'GitHub', icon: 'logos:github-icon', url: 'https://github.com/' },
                { label: 'Vercel', icon: 'logos:vercel-icon', url: 'https://vercel.com/' },
                { label: 'Supabase', icon: 'logos:supabase-icon', url: 'https://supabase.com/' },
                { label: 'Docker', icon: 'logos:docker-icon', url: 'https://www.docker.com/' },
                { label: 'Next.js', icon: 'logos:nextjs-icon', url: 'https://nextjs.org/' },
                { label: 'Kotlin', icon: 'logos:kotlin-icon', url: 'https://kotlinlang.org/' },
            ]
        },
    ],
    footer: {
        icon: 'code_deployed',
    },
}

const projects = {
    id: 'projects',
    header: {
        icon: 'material-symbols:rocket-launch',
        title: 'Projects',
    },
    // Project cards can optionally show a screenshot: add an `image: { src, alt, ... }` entry
    // (see src/components/Projects.astro). Without one the card is text-only.
    items: [
        {
            header: {
                title: 'Bunty: AI entertainment companion',
            },
            paragraphs: [
                'A screen-overlay AI companion for Indian users. I built a functional APK prototype and defined the product vision and moat.',
                'I also wrote a 3-phase go-to-market playbook (0 to 500K MAU), designed a freemium-to-subscription monetization model, and identified 5 critical scaling risks with resilience frameworks.',
            ],
            skills: [
                { label: 'Android', icon: 'logos:android-icon' },
                { label: 'Claude Code', icon: 'logos:claude-icon' },
                { label: 'JavaScript', icon: 'logos:javascript' },
                { label: 'TypeScript', icon: 'logos:typescript-icon' },
            ],
            links: {
                page: 'https://drive.google.com/drive/folders/1TM_gReB-2-sTYx3SYha7MNP9HIdFxSRY',
            },
        },
        {
            header: {
                title: 'LiftLog',
            },
            paragraphs: [
                'An offline workout journal for Android. It records what you actually lifted, plans training as a repeating cycle, and shows whether your volume, weights and body weight are moving the right way, with a home-screen widget.',
                'No account, no network permission, no ads: data stays on the device. Open source.',
            ],
            skills: [
                { label: 'Kotlin', icon: 'logos:kotlin-icon' },
                { label: 'Android', icon: 'logos:android-icon' },
            ],
            links: {
                page: 'https://github.com/Raaandam/LiftLog/releases/latest',
                sourceCode: 'https://github.com/Raaandam/LiftLog',
            },
        },
        {
            header: {
                title: 'Tripwire',
            },
            paragraphs: [
                'An Android app blocker that limits apps without seeing what you do in them. When a limit runs out, the app slowly blurs out instead of slamming shut. It supports per-app and group limits and scheduled blocks.',
                'It has no internet permission and only knows which app is open, so nothing leaves the phone. Open source (MIT).',
            ],
            skills: [
                { label: 'Kotlin', icon: 'logos:kotlin-icon' },
                { label: 'Android', icon: 'logos:android-icon' },
            ],
            links: {
                page: 'https://github.com/Cuckcoderr/tripwire-app-blocker/releases/latest',
                sourceCode: 'https://github.com/Cuckcoderr/tripwire-app-blocker',
            },
        },
        {
            header: {
                title: 'Talficer Chess Club',
            },
            paragraphs: [
                'A chess training web app where you play against a dragon with one human weakness. Spot it, exploit it and win the right way, with a review after every game.',
                'I built the complete frontend.',
            ],
            skills: [
                { label: 'Next.js', icon: 'logos:nextjs-icon' },
                { label: 'React', icon: 'logos:react' },
            ],
            links: {
                page: 'https://talficer.centralindia.cloudapp.azure.com/',
            },
        },
    ],
    footer: {
        icon: 'code_deployed',
    },
};

const contact = {
    id: 'contact',
    header: {
        icon: 'material-symbols:contact-support',
        title: 'Contact',
    },
    socials,
};

const footer = {
    paragraphs: [
        `Created by ${name}. Based on the open-source portfolio template by <a class="link" href="https://github.com/Sauvillers/portfolio" target="_blank" rel="noopener noreferrer">Lauren Sauvillers</a> (MIT license). Built with <a class="link" href="https://astro.build/" target="_blank" rel="noopener noreferrer">Astro 🚀</a>, <a class="link" href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer">Tailwind CSS</a> and <a class="link" href="https://motion.dev/" target="_blank" rel="noopener noreferrer">Motion One</a>. Illustrations by <a class="link" href="https://undraw.co/" target="_blank" rel="noopener noreferrer">unDraw</a>, icons by <a class="link" href="https://fonts.google.com/icons" target="_blank" rel="noopener noreferrer">Google</a>. The font is Inter by <a class="link" href="https://rsms.me/inter/" target="_blank" rel="noopener noreferrer">Rasmus</a>.`,
    ],
}

const layout = {
    head,
    header: {
        navItems,
        socials,
    },
    sidenav: {
        navItems,
    },
    sidebar: {
        socials,
    },
    footer,
};

export const INDEX = {
    layout,
    hero,
    about,
    experience,
    expertise,
    technologies,
    projects,
    contact,
};

export const NOT_FOUND = {
    layout: {
        ...layout,
        head: {
            ...layout.head,
            title: 'Page not found - ' + name,
        },
    },
    id: 'not-found',
    title: '404',
    subtitle: 'Page not found',
    footer: {
        icon: 'fitness_stats',
        iconClass: 'transform -scale-x-100',
    },
    arrowLeftIcon: 'material-symbols:arrow-back',
    arrowBottomIcon: 'material-symbols:arrow-downward',
    navTitle: 'Are you looking for any of these?',
    navItems,
};
