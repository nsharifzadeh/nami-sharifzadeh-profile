export default function About() {
  const skills = [
    {
      category: "Programming & Frameworks",
      items: ["C#", ".NET Core", "ASP.NET MVC", "JavaScript", "TypeScript", "Python", "React", "Next.js", "Angular", "Node.js"],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS (Lambda, EC2, SQS, SNS, DynamoDB)", "Azure (VMs, Service Bus, Event Grid, Functions)", "CI/CD Pipelines"],
    },
    {
      category: "AI & Developer Productivity",
      items: ["Cursor", "OpenAI Codex", "Claude", "AI-assisted code generation", "Prompt engineering", "Code review automation"],
    },
    {
      category: "Data Science & Analytics",
      items: ["Python (Pandas, NumPy)", "Data Analysis", "Data Visualization", "Statistical Modeling", "Machine Learning", "Data Cleaning & Transformation"],
    },
    {
      category: "Cybersecurity & Identity",
      items: ["OAuth 2.0", "Okta SSO", "Authentication & Authorization", "Secure API Design", "OWASP principles", "IAM"],
    },
    {
      category: "Architecture & Databases",
      items: ["REST APIs", "Event-Driven Architecture", "Microservices", "SQL Server", "Azure SQL", "DynamoDB"],
    },
  ];

  const experience = [
    {
      title: "Software Developer II",
      company: "J. J. Keller & Associates, Inc.",
      location: "Neenah, WI",
      period: "April 2023 – Oct 2024",
      bullets: [
        "Developed and maintained Leave Manager® modules using C#, .NET, MVC, SQL, and JavaScript.",
        "Designed and implemented a dashboard landing page, improving usability and data accessibility.",
        "Built and deployed serverless AWS Lambda APIs for internal and external data consumption.",
        "Implemented an event-driven ingestion pipeline using SQS and DynamoDB for real-time transaction processing.",
        "Leveraged AI-assisted development tools (Cursor, Claude) to accelerate feature delivery and improve code quality.",
        "Led migration from Basic Authentication to Okta SSO, enhancing security and user experience.",
        "Troubleshot Azure CI/CD pipelines and resolved staging and deployment issues.",
      ],
    },
    {
      title: "Web Developer",
      company: "Motivation Technologies",
      location: "Webster Groves, MO",
      period: "October 2018 – March 2023",
      bullets: [
        "Built responsive web applications using React, TypeScript, and modern CSS frameworks.",
        "Developed backend services and REST APIs using ASP.NET and C#.",
        "Delivered marketing and LMS web pages rapidly using a custom CMS.",
        "Integrated data tracking and analytics to improve user engagement insights.",
        "Utilized Azure SQL and monitoring tools (Azure Monitor, Application Insights) to ensure system reliability.",
        "Applied secure coding practices aligned with modern web security standards.",
      ],
    },
    {
      title: "Lead Software Developer",
      company: "Sunset Transportation",
      location: "St. Louis, MO",
      period: "June 2015 – October 2018",
      bullets: [
        "Architected and enhanced PayLogik®, a freight audit and payment platform using .NET.",
        "Built an invoice delivery system improving operational efficiency.",
        "Integrated Comdata Virtual MasterCard payment processing system.",
        "Improved system stability and performance through code optimization and debugging.",
      ],
    },
    {
      title: "Software Developer",
      company: "STATS LLC",
      location: "Northbrook, IL",
      period: "August 2012 – June 2014",
      bullets: [
        "Developed internal tools for monitoring real-time sports data.",
        "Maintained and enhanced SQL stored procedures to ensure accurate league data processing.",
      ],
    },
  ];

  const certifications = [
    "Microsoft Python Development",
    "Supervised Machine Learning: Regression and Classification",
    "Advanced Learning Algorithms",
    "Post Graduate Program in Cloud Computing",
  ];

  return (
    <div className="container mx-auto px-4 py-8">

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-6">
            About <span className="text-accent">Me</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Versatile Software Developer with <span className="font-semibold text-accent">10+ years of experience</span> designing,
            developing, and deploying scalable web applications, enterprise systems, and cloud-based solutions.
            Strong background in .NET, AWS, and modern frontend frameworks, now expanding into{" "}
            <span className="font-semibold">AI-assisted development, Data Science, and Cybersecurity</span> through
            UCLA Extension programs.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-white dark:bg-slate-900 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-10">
            Technical <span className="text-accent">Skills</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((group) => (
              <div
                key={group.category}
                className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
              >
                <h3 className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-full text-gray-700 dark:text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-gray-50 dark:bg-gray-950 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-10">
            Professional <span className="text-accent">Experience</span>
          </h2>
          <div className="space-y-10">
            {experience.map((job) => (
              <div key={job.title + job.company} className="relative pl-6 border-l-2 border-accent">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-accent" />
                <div className="mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{job.title}</h3>
                  <p className="text-accent font-medium">{job.company}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {job.location} &middot; {job.period}
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 text-gray-700 dark:text-gray-300 text-base">
                      <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="bg-white dark:bg-slate-900 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Education */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
              <span className="text-accent">Education</span>
            </h2>
            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
                <p className="font-semibold text-gray-900 dark:text-gray-100">Bachelor of Science in Computer Engineering</p>
                <p className="text-accent mt-1">Southern Illinois University Edwardsville</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
                <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1">Currently Pursuing</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">Data Science &amp; Cybersecurity Programs</p>
                <p className="text-accent mt-1">UCLA Extension</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
              <span className="text-accent">Certifications</span>
            </h2>
            <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 space-y-3">
              {certifications.map((cert) => (
                <div key={cert} className="flex gap-3 items-start text-gray-700 dark:text-gray-300">
                  <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                  {cert}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
