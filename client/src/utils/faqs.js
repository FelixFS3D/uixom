export const faqs = [
  {
    category: 'Security & Privacy',
    questions: [
      {
        question: 'How do you ensure my data remains confidential during AI development?',
        answer: 'All AI prototyping and model training occurs exclusively on our private, isolated infrastructure. Your data never leaves our controlled environment and is never sent to third-party cloud services like OpenAI, AWS, or Google Cloud. We operate on a zero-trust architecture where data sovereignty is paramount.'
      },
      {
        question: 'Are you GDPR compliant?',
        answer: 'Absolutely. Data protection is built into our engineering process from day one. We implement privacy-by-design principles, ensuring all systems we build are fully compliant with GDPR, UK Data Protection Act 2018, and industry-specific regulations. We provide full audit trails and documentation for compliance reviews.'
      },
      {
        question: 'What happens to my code and intellectual property?',
        answer: 'You own 100% of the code we write for you. All intellectual property rights transfer to you upon project completion. We sign NDAs as standard practice and can work under your existing confidentiality agreements. Your business logic, algorithms, and proprietary processes remain entirely yours.'
      },
      {
        question: 'How secure is on-premise infrastructure compared to cloud?',
        answer: 'On-premise infrastructure gives you complete physical and logical control over your data. There are no shared resources, no multi-tenant risks, and zero exposure to third-party breaches. For businesses handling sensitive information—financial data, medical records, or proprietary R&D—on-premise solutions eliminate entire categories of security risks inherent to cloud computing.'
      }
    ]
  },
  {
    category: 'Pricing & Investment',
    questions: [
      {
        question: 'What is the typical investment for a bespoke software project?',
        answer: 'Project investments typically range from £15,000 for focused applications (booking systems, internal portals) to £50,000+ for comprehensive enterprise platforms with AI integration. Unlike subscription-based SaaS, this is a capital investment in an owned asset. We provide fixed-price quotes after an initial discovery session to understand your exact requirements.'
      },
      {
        question: 'How does the cost compare to off-the-shelf SaaS solutions?',
        answer: 'While SaaS appears cheaper initially (£50-500/month), the long-term cost is significantly higher. A £300/month SaaS subscription costs £18,000 over 5 years—with zero ownership and ongoing vendor dependency. Our bespoke solutions are one-time investments that you own outright, with optional maintenance contracts starting from £500/month. Over 3-5 years, ownership becomes substantially more cost-effective.'
      },
      {
        question: 'Do you offer payment plans or phased delivery?',
        answer: 'Yes. For larger projects, we structure delivery in milestone-based phases with corresponding payment schedules. Typical structure: 30% upfront (discovery & architecture), 40% at mid-project (core functionality complete), 30% on final delivery. This protects both parties and ensures continuous value delivery.'
      },
      {
        question: 'What are the ongoing costs after launch?',
        answer: 'Ongoing costs are optional and transparent. Hosting on your own infrastructure has no monthly fees beyond your internet connection. If you choose cloud hosting (AWS, DigitalOcean), expect £50-300/month depending on traffic. Optional support & maintenance retainers start from £500/month for updates, monitoring, and feature additions. Many clients run independently with zero monthly costs.'
      }
    ]
  },
  {
    category: 'Process & Timeline',
    questions: [
      {
        question: 'How long does a typical project take?',
        answer: 'Timeline depends on complexity. A focused application (booking system, CRM) typically takes 8-12 weeks. Full-stack platforms with AI integration require 3-6 months. We provide detailed project timelines during the discovery phase, with clear milestones and deliverable dates. Rush projects can be accommodated with adjusted scheduling.'
      },
      {
        question: 'What is your development process?',
        answer: 'We follow an Agile methodology with weekly progress updates. Process: (1) Discovery session to define requirements, (2) Technical architecture & database design, (3) Iterative development with regular demos, (4) User testing & refinement, (5) Deployment & handover. You have visibility into the entire process with access to staging environments throughout development.'
      },
      {
        question: 'Will I be able to modify the code after delivery?',
        answer: 'Absolutely. We deliver clean, well-documented code with full technical documentation. If you have an internal development team, they can maintain and extend the system independently. We also offer training sessions and knowledge transfer workshops. Alternatively, we provide ongoing support retainers if you prefer us to handle all technical updates.'
      },
      {
        question: 'Can you integrate with our existing systems?',
        answer: 'Yes. We specialize in API integration and legacy system connectivity. Whether you need to connect to existing CRMs (Salesforce, HubSpot), accounting software (Xero, QuickBooks), payment gateways (Stripe, PayPal), or custom internal systems, we design robust integration layers that ensure seamless data flow across your entire technology ecosystem.'
      }
    ]
  },
  {
    category: 'Technical Capabilities',
    questions: [
      {
        question: 'What technologies do you use?',
        answer: 'We operate a dual-stack approach: (1) Backend: Java with Spring Boot for enterprise-grade logic, or Node.js with Express for rapid development. Databases: PostgreSQL, MySQL, or MongoDB depending on your data structure. (2) Frontend: React for modern, responsive interfaces. (3) Infrastructure: Docker containerization, CI/CD pipelines, and Proxmox virtualization for on-premise deployments. Technology choices are driven by your specific requirements, not vendor preferences.'
      },
      {
        question: 'Do you build mobile apps?',
        answer: 'We build progressive web applications (PWAs) that work flawlessly on mobile devices without requiring app store distribution. PWAs offer instant updates, no installation friction, and work across iOS and Android. For clients requiring native mobile apps, we can architect responsive APIs that your mobile development team (or a partner agency) can integrate with.'
      },
      {
        question: 'Can you handle high-traffic applications?',
        answer: 'Yes. We design scalable architectures from the ground up. Our systems handle everything from small internal tools (100 users) to public-facing platforms (100,000+ monthly visitors). We implement load balancing, database optimization, caching strategies (Redis), and CDN integration. Performance testing is included in our delivery process to ensure your system performs under real-world load.'
      },
      {
        question: 'What is your approach to AI integration?',
        answer: 'We develop custom AI solutions in our private R&D lab using open-source models (Llama, Mistral, Stable Diffusion) that we train on your specific data. This ensures complete data sovereignty—no data ever reaches OpenAI, Google, or other third parties. Common applications: predictive analytics, document processing, chatbots, computer vision for quality control. All models are deployed on-premise or on your private infrastructure.'
      }
    ]
  },
  {
    category: 'Infrastructure & Hosting',
    questions: [
      {
        question: 'Should I host on-premise or in the cloud?',
        answer: 'It depends on your priorities. On-premise hosting offers complete control, zero monthly cloud fees, and absolute data sovereignty—ideal for businesses handling sensitive data or seeking long-term cost efficiency. Cloud hosting (AWS, DigitalOcean) offers easier scalability and geographic distribution—better for global applications with variable traffic. We help you evaluate total cost of ownership (TCO) over 5 years to make an informed decision.'
      },
      {
        question: 'Do you provide hosting, or do I need my own servers?',
        answer: 'We offer flexible options: (1) You provide infrastructure: We deploy to your on-premise servers or existing cloud accounts. (2) Managed cloud hosting: We set up and manage your cloud infrastructure (AWS, DigitalOcean) with transparent monthly costs. (3) On-premise consulting: We specify, source, and install dedicated hardware in your offices—you own the physical servers, we handle the technical setup.'
      },
      {
        question: 'What if my server goes down?',
        answer: 'For cloud-hosted applications, we implement automated monitoring, backups, and failover strategies. Typical uptime: 99.9%. For on-premise setups, we design redundant systems with backup power and disaster recovery plans. Optional support retainers include 24/7 monitoring and rapid response for critical systems. We provide detailed runbooks so your team can handle common issues independently.'
      },
      {
        question: 'How do updates and maintenance work?',
        answer: 'We deliver systems with automated update mechanisms. Security patches and dependency updates can be applied by your team or handled under a support retainer. Major feature additions are scoped as separate projects. For clients on support contracts, we proactively monitor for security vulnerabilities, apply patches, and perform database optimization. You always maintain full control over when updates are deployed.'
      }
    ]
  }
];


