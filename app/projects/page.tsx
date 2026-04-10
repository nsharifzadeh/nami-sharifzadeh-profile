const projects = [
  {
    title: "Analytics Dashboard",
    description:
      "Built an interactive data dashboard using Chart.js to visualize key business metrics. Features dynamic chart types (bar, line, pie), real-time data updates, and a responsive layout for desktop and mobile use.",
    tags: ["Chart.js", "JavaScript", "TypeScript", "React", "Data Visualization"],
    highlights: [
      "Interactive multi-chart layout with drill-down capability",
      "Real-time data refresh with configurable intervals",
      "Responsive design optimized for both desktop and mobile",
    ],
  },
  {
    title: "Scratcher Game — LMS Integration",
    description:
      "Designed and developed a virtual scratch ticket mini-game embedded within a Learning Management System to boost learner engagement. Players earn scratch tickets as rewards for completing course milestones.",
    tags: ["React", "TypeScript", "Canvas API", "LMS", "Gamification"],
    highlights: [
      "Canvas-based scratch reveal animation with touch and mouse support",
      "Integrated with LMS course completion events via API hooks",
      "Configurable reward tiers and prize pools per course",
    ],
  },
  {
    title: "Okta SSO Migration",
    description:
      "Led the full migration from Basic Authentication to Okta Single Sign-On for an enterprise SaaS application. Improved security posture and eliminated credential-based auth across internal and customer-facing surfaces.",
    tags: ["Okta", "OAuth 2.0", "SSO", "C#", ".NET", "Identity & Access Management"],
    highlights: [
      "Replaced Basic Auth across all API endpoints with Okta JWT validation",
      "Configured Okta application, scopes, and role-based access policies",
      "Reduced auth-related support tickets and improved login UX",
    ],
  },
  {
    title: "Comdata Virtual Mastercard Integration",
    description:
      "Integrated Comdata's Virtual MasterCard API into a third-party logistics freight audit and payment platform (PayLogik®). Enabled automated carrier payments via virtual card issuance directly from the audit workflow.",
    tags: ["C#", ".NET", "REST API", "Payment Processing", "Freight Audit", "3PL"],
    highlights: [
      "Integrated Comdata Virtual Card API for on-demand card issuance",
      "Automated payment triggers tied to approved freight audit records",
      "Handled tokenization, error recovery, and transaction reconciliation",
    ],
  },
  {
    title: "Freight Rating Engine",
    description:
      "Architected and built a freight rating engine for a third-party logistics company. The engine evaluates carrier rates across multiple providers in real time, applying business rules to surface the optimal routing and cost.",
    tags: ["C#", ".NET", "SQL Server", "REST APIs", "3PL", "Logistics"],
    highlights: [
      "Multi-carrier rate comparison with configurable ranking rules",
      "Business rules engine for accessorial charges and lane-based pricing",
      "Integrated with carrier APIs (LTL & FTL) for live quote retrieval",
    ],
  },
];

const tagColors: Record<string, string> = {
  "Chart.js": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  "React": "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
  "TypeScript": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "C#": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  ".NET": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  "Okta": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "OAuth 2.0": "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
};

function TagPill({ label }: { label: string }) {
  const color =
    tagColors[label] ??
    "bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300";
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${color}`}>
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-8">

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-6">
            My <span className="text-accent">Projects</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            A selection of systems, tools, and features I&apos;ve built across enterprise software, logistics,
            identity management, and web development.
          </p>
        </div>
      </section>

      {/* Project Cards */}
      <section className="bg-white dark:bg-slate-900 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow duration-200"
              >
                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                  {project.title}
                </h2>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-6 flex-1">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2 items-start text-sm text-gray-700 dark:text-gray-300">
                      <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                  {project.tags.map((tag) => (
                    <TagPill key={tag} label={tag} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
