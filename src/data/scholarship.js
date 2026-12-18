/**
 * Everything editable on the Cohort 2 scholarship page lives here.
 * Anything set to null / [] is either hidden or shown as a neutral placeholder. Never invent numbers.
 */
export const SCHOLARSHIP = {
  cohortLabel: '100 Days Tech Challenge · Cohort 2',
  currency: 'NGN',
  certificateFee: 17500,          // certificate payment (established arrangement)
  valueNaira: 380000,             // normal programme value shown on the page

  // ---- URGENCY (hero) ----
  deadlineISO: null,              // e.g. '2027-01-20T23:59:00+01:00'. Real countdown appears once set.
  deadlineLabel: null,            // optional readable text, e.g. 'Tuesday 20 January'. Shown beside the countdown.
  registrationsCount: null,       // e.g. 412 -> "412 applications received". null hides the number.

  // ---- SCHOLARSHIP INFO (hidden until you fill it in) ----
  slotsPerTrack: 100,             // scholarship slots available for EACH learning track (confirmed)
  eligibility: [],                // e.g. ['Open to residents of Nigeria', ...]. [] hides the block.
  selectionNote: null,            // e.g. 'Applicants are notified by email by 25 January.'
  prizeRulesNote: null,           // e.g. 'Full giveaway rules are shared inside the programme.'
  paymentTimingNote: 'You will be told exactly when and how to pay, so there are no surprises.',

  // ---- FLOW ----
  // false: the form submits an application only (default).
  // true : after submitting, the Flutterwave certificate payment opens straight away.
  collectPaymentOnApply: false,
  minReasonLength: 120,
  flutterwavePublicKey: import.meta.env.VITE_FLW_PUBLIC_KEY || '',
  txRefPrefix: 'MTL-C2',
  telegramUrl: 'https://t.me/+JmmhQa3YglI3NmY8',
};

/** Show friendly placeholders (e.g. "closing date to be announced") until real values are set. Set false at launch. */
export const SHOW_PLACEHOLDERS = true;

/** Paths. Content is based on the course pages already on the site. Data Analysis was written fresh: please review. */
export const tracks = [
  {
    id: 'product-design', title: 'Product Design', icon: 'design', tint: '#E0E9FE',
    intro: 'Every app and website you use was designed by someone. Product design is working out what people need, then shaping it into screens that are easy and pleasant to use.',
    learn: ['How to research users and understand their problems', 'Wireframes, user flows and clear visual hierarchy', 'Typography, colour and building a design system', 'Interactive prototypes and usability testing'],
    tools: ['Figma: auto-layout, components and variants', 'Clickable, high-fidelity prototypes'],
    create: ['A clickable app or website prototype', 'A reusable design system kit', 'A portfolio case study you can show'],
    useful: 'Companies of every size need people who can make their products simple to use, whether in a team or as a freelancer.',
    ai: 'Explore AI tools that speed up research, spark ideas and polish your work, while you keep the design decisions.',
  },
  {
    id: 'web-development', title: 'Web Development', icon: 'code', tint: '#DDF9FF',
    intro: 'Web development is how websites and web apps are built. You start from the basics and finish with something live on the internet.',
    learn: ['Structuring and styling responsive pages with HTML and CSS', 'JavaScript: making pages interactive and working with APIs', 'Building modular apps with modern tooling', 'Version control and working in a team'],
    tools: ['HTML, CSS and JavaScript', 'Git and GitHub', 'Deployment to a live domain'],
    create: ['A responsive website built from a design', 'An interactive web application', 'A capstone project launched live'],
    useful: 'Businesses, creators and startups all need websites and web apps. These skills open doors to freelancing, building your own product or junior developer roles.',
    ai: 'Use AI pair-programming tools to generate, debug and refactor code faster, while you learn what the code actually does.',
  },
  {
    id: 'data-analysis', title: 'Data Analysis', icon: 'chart', tint: '#E3F8EB',
    intro: 'Data analysis turns raw numbers into answers. You learn to collect and clean data, find patterns and explain what they mean to people who have to make decisions.',
    learn: ['Gathering and cleaning messy data', 'Finding patterns and asking the right questions', 'Presenting findings with clear charts', 'Telling a story people can act on'],
    tools: ['Spreadsheets for analysis', 'Charting and dashboard tools', 'Practical, hands-on datasets'],
    create: ['A cleaned dataset with analysis', 'A dashboard that tracks key numbers', 'A short report of your findings'],
    useful: 'Sales, marketing, finance and operations teams all rely on people who can read data and explain it. It is useful in almost any workplace.',
    ai: 'Learn how AI can support your analysis and workflow, so you get from raw data to useful answers more smoothly.',
  },
  {
    id: 'cybersecurity', title: 'Cybersecurity', icon: 'shield', tint: '#F0E7FF',
    intro: 'Cybersecurity is about keeping people, businesses and systems safe online. You learn how attacks happen so you can recognise and stop them.',
    learn: ['How networks and computer systems work', 'Common threats such as phishing and malware', 'Finding weaknesses with vulnerability assessments', 'Hardening systems, encryption and incident response basics'],
    tools: ['Hands-on virtual security labs', 'Linux command-line essentials', 'Vulnerability scanning and monitoring concepts'],
    create: ['A vulnerability assessment report', 'Lab write-ups that show your practical skills'],
    useful: 'Every organisation that stores data needs to protect it. The skills also make you safer in your own digital life.',
    ai: 'See how AI tools are used in security work and how to put them to use responsibly.',
  },
  {
    id: 'digital-marketing', title: 'Digital Marketing', icon: 'megaphone', tint: '#FCE4EC',
    intro: 'Digital marketing is how brands get found and chosen online. You learn to understand an audience, create content and measure what works.',
    learn: ['Brand positioning, audience personas and marketing funnels', 'SEO and keyword research', 'Social media content across major platforms', 'Paid ads, email marketing and reading your results'],
    tools: ['Meta Ads and Google Ads', 'Google Analytics 4', 'Content calendars and email tools'],
    create: ['A content plan for a brand', 'A paid advertising campaign', 'A performance report you can show a client'],
    useful: 'Businesses of every size need customers online. Marketing skills work for a job, for freelancing or for growing your own business.',
    ai: 'Use AI tools to plan campaigns, draft and refine content and speed up reporting, while you steer the strategy.',
  },
  {
    id: 'ai-automation', title: 'AI Automation', icon: 'spark', tint: '#FFEEDB',
    intro: 'AI automation is teaching software to do repetitive work for you. You learn to connect tools and AI models into workflows that run on their own.',
    learn: ['Automation principles, APIs and webhooks', 'Building multi-step automated workflows', 'Connecting AI models to your data and apps', 'Custom AI agents and support bots'],
    tools: ['Make.com, n8n and Zapier', 'AI models connected to external tools and databases'],
    create: ['Automated workflows for real tasks', 'A customer-support triage bot', 'An end-to-end solution for a portfolio client'],
    useful: 'Teams lose hours to repetitive tasks like lead handling, replies and reports. People who can automate them are valuable to businesses and as freelancers.',
    ai: 'AI is the skill itself here: you learn to build with it, not just use it.',
  },
  {
    id: 'video-editing', title: 'Video Editing', icon: 'play', tint: '#FEF3D6',
    intro: 'Video editing is how raw footage becomes a story people want to watch. You learn pacing, sound and style for the platforms people actually use.',
    learn: ['Cutting, pacing and storytelling rhythm', 'Audio cleanup, sound design and music', 'Colour correction and grading', 'Captions, motion graphics and exporting for social platforms'],
    tools: ['Premiere Pro, CapCut Pro and DaVinci Resolve', 'Captions and motion effects'],
    create: ['Short-form edits for Reels, TikTok and YouTube', 'A showreel of your best work', 'Client-style projects'],
    useful: 'Brands, creators and marketing teams constantly need video. It is a skill you can use in a job, as a freelancer or for your own channel.',
    ai: 'Explore AI tools that make editing faster and more efficient, so more of your time goes into creative choices.',
  },
];

export const valueItems = [
  { icon: 'book', title: 'Access to the learning programme', text: 'The full 100 Days Tech Challenge for your chosen path.' },
  { icon: 'code', title: 'Digital skills training', text: 'Hands-on training in a skill you can use.' },
  { icon: 'spark', title: 'AI-integrated learning', text: 'Your skill taught alongside the AI tools that go with it.' },
  { icon: 'people', title: 'Mentorship and community access', text: 'Guidance from mentors and an active tech community around you.' },
  { icon: 'briefcase', title: 'Career readiness guidance', text: 'Guidance on building a portfolio, pitching for clients and finding jobs. Opportunities are pursued, not promised.' },
  { icon: 'hammer', title: 'Practical learning experiences', text: 'Work on real tasks so you finish with something to show.' },
  { icon: 'gift', title: 'Programme rewards and opportunities', text: 'A chance to win prizes and to be considered for internship opportunities.' },
];

/** What applicants should cover in their reason (shown on the page and as the form helper). */
export const applicationPrompts = [
  { title: 'Your circumstances', text: 'What is your situation right now, and what makes the full cost hard to meet?' },
  { title: 'Your aspirations', text: 'What do you want to build, become or achieve with this skill?' },
  { title: 'The difference it makes', text: 'How would this support change your learning journey?' },
];

/** Award night video. { mp4, poster } or { youtubeId }. Both null shows a placeholder. */
export const awardNightVideo = { mp4: null, youtubeId: null, poster: null, caption: 'Capstone Awards Night' };

/** Community tiles: only what exists today (virtual community). Add src for a photo. Add or remove freely. */
export const communityTiles = [
  { tag: 'Celebrations', title: 'Winners and achievements', text: 'Learners recognised for what they built.', src: null, tint: '#FEF3D6' },
  { tag: 'Mentorship', title: 'Guidance along the way', text: 'Mentors who help you get unstuck.', src: null, tint: '#E0E9FE' },
  { tag: 'Community', title: 'Activities and conversations', text: 'A community that talks, shares and shows up.', src: null, tint: '#F0E7FF' },
];

/**
 * Video testimonials (shown directly under the hero). Add one object per video:
 * { name: 'Learner name', role: 'Track', mp4: '/assets/videos/x.mp4', poster: '/assets/images/x.jpg' }  or  { youtubeId: 'abc123' }.
 * Entries with no mp4/youtubeId render as sized placeholders. Delete the extras once real videos are in.
 */
export const videoTestimonials = [
  { name: null, role: null, mp4: null, youtubeId: null, poster: null },
  { name: null, role: null, mp4: null, youtubeId: null, poster: null },
  { name: null, role: null, mp4: null, youtubeId: null, poster: null },
  { name: null, role: null, mp4: null, youtubeId: null, poster: null },
];

export const faqs = [
  { q: 'What exactly is the 100 Days Tech Challenge?', a: ['It is MoonTechLife\'s virtual programme where you pick one digital skill and build it over 100 days. Alongside the skill, you learn the AI tools that go with it, get mentorship and take part in community activities.', 'Beyond the skill, you are guided on building a portfolio and on how to find clients and jobs. You finish with practical work you can show and a MoonTechLife certificate. This is Cohort 2.'] },
  { q: 'Who can participate?', a: ['Anyone who wants to learn a digital skill. That includes complete beginners, people already learning who want structure, and professionals adding a new skill.', 'The scholarship is a separate step: you apply for it and explain why you need it.'] },
  { q: 'Do I need previous experience?', a: ['No. Several paths are designed for beginners and start from the basics. Each path page tells you who it suits, and the course finder on our Courses page can help you choose.', 'If you are not sure which path fits, write to us at Team@moontechlife.com before applying.'] },
  { q: 'What skills can I choose from?', a: ['Seven paths: Product Design, Web Development, Data Analysis, Cybersecurity, Digital Marketing, AI Automation and Video Editing. You choose one when you apply. The Learning paths section above explains what each one covers.'] },
  { q: 'How does the AI-integrated learning work?', a: ['AI is part of how each path is taught, not an extra topic at the end. In Video Editing you explore AI tools that make editing faster. In Data Analysis you learn how AI supports your analysis. In Web Development you use AI to help write and debug code. In AI Automation, building with AI is the skill itself.', 'You still learn the craft and the fundamentals. AI is there to make you more productive and to prepare you for workplaces where it is becoming normal.'] },
  { q: 'How will the programme be delivered?', a: ['The programme is virtual, so you can take part from wherever you are. You learn through the MoonTechLife learning portal and connect with mentors and other learners in our community channels.', 'There are no physical classes to attend.'] },
  { q: 'Will I have access to mentors?', a: ['Yes. Mentorship is part of the programme. Mentors guide you, help you get unstuck and give you direction, and you learn alongside a community of other participants.'] },
  { q: 'Will I learn how to get clients and jobs?', a: ['Yes. Career readiness is part of the challenge, not an afterthought. You are guided on how to build a professional portfolio, pitch your services to potential clients, find the places and platforms where clients look, search for relevant jobs, and position yourself and communicate your value.', 'This is guidance on how to pursue opportunities. We do not promise that any participant will get a job or a client.'] },
  { q: 'What happens after I complete the programme?', a: ['You receive your MoonTechLife certificate and keep the practical work you built during the programme. Throughout the challenge you are also guided on turning your skill into opportunities: building a professional portfolio, pitching your services to clients, finding platforms where clients look, and searching and applying for jobs. You also stay part of the MoonTechLife community.', 'We guide you on how to pursue these opportunities. We do not promise that any participant will get a job or a client.', 'Participants may also be considered for internship opportunities where they are available. These are not guaranteed.'] },
  { q: 'How does the certificate payment work?', a: ['The programme normally has a value of ₦380,000. For this cohort the training is offered on scholarship, and the amount you pay is the ₦17,500 certificate payment. Payments are made securely through Flutterwave.', '__PAYMENT_NOTE__'] },
  { q: 'Why is the programme valued at ₦380,000?', a: ['The value reflects everything you get access to, not just a set of lessons:', '• The full learning programme and skills training for your chosen path.\n• AI-integrated learning, so you learn the tools that go with the skill.\n• Mentorship and access to an active tech community.\n• Practical learning experiences that leave you with real work.\n• Career readiness guidance: portfolio, pitching, finding clients and jobs.\n• A chance to win prizes and to be considered for internship opportunities.'] },
  { q: 'How does the scholarship application work?', a: ['You fill in the application form and explain why you need the scholarship: your circumstances, your aspirations and how financial support would make a difference to your learning.', 'There are 100 scholarship slots available for each learning track. Applications are considered through MoonTechLife\'s selection process, based on your application and the strength of your reasoning, not on how quickly you apply. Applying does not guarantee a scholarship.', '__SELECTION_NOTE__'] },
  { q: 'How can I qualify for the laptop giveaway and other prizes?', a: ['Participants stand a chance to win laptops and other giveaways as part of the programme. Taking part in the programme and its community activities is how you put yourself in the running.', 'Prizes are not guaranteed to every participant, and we do not promise a specific number or type of prize.', '__PRIZE_NOTE__'] },
  { q: 'Are there internship opportunities?', a: ['Practical experience is built into the programme, and participants may be considered for internship opportunities. These depend on what is available, and they are not guaranteed to every participant.'] },
  { q: 'How do I register?', a: ['1. Choose your path.\n2. Complete the scholarship application and tell us why you need the scholarship.\n3. We review applications and contact you by email.\n4. If you are selected, you complete the ₦17,500 certificate payment and we send your learning portal access to your email.'] },
];
