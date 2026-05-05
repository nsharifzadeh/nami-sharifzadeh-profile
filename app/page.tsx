import Carousel, { CarouselSlide } from "./ui/carousel";
import TypingHeadline from "./ui/typing-headline";

const slides: CarouselSlide[] = [
  {
    label: "Full-Stack Engineering",
    headline: "10+ Years Building Web Applications That Scale",
    body: "From ASP.NET MVC to Next.js and React, I've designed and shipped production systems across enterprise SaaS, logistics, and LMS platforms — always with performance and maintainability in mind.",
    accent: "bg-blue-500",
  },
  {
    label: "Cloud & AWS",
    headline: "Serverless, Event-Driven, and Built for the Cloud",
    body: "Experienced with AWS Lambda, SQS, SNS, DynamoDB, and Azure services. I design event-driven pipelines and serverless APIs that handle real-world transaction loads reliably.",
    accent: "bg-orange-500",
  },
  {
    label: "AI-Assisted Development",
    headline: "Leveraging AI to Ship Better Code, Faster",
    body: "I integrate AI tools like Claude and Cursor into my daily workflow — from code generation and review automation to prompt engineering — so I can focus on the work that matters most.",
    accent: "bg-violet-500",
  },
  {
    label: "Cybersecurity",
    headline: "Security-First Architecture from the Ground Up",
    body: "With hands-on experience in Okta SSO, OAuth 2.0, IAM, and OWASP principles, I build systems where identity and access security aren't an afterthought — they're part of the foundation.",
    accent: "bg-rose-500",
  },
  {
    label: "Data Science",
    headline: "Turning Data into Decisions",
    body: "Using Python, Pandas, NumPy, and machine learning fundamentals gained through UCLA Extension, I analyze and model data to surface insights that drive product and business decisions.",
    accent: "bg-emerald-500",
  },
  {
    label: "New Certificate",
    headline: "Introduction to Linux — LFS101 Certified",
    body: "Just earned the Linux Foundation's LFS101 certificate. A solid foundation in Linux fundamentals, command-line tools, and open-source principles — adding another layer to my systems and DevOps toolkit.",
    accent: "bg-yellow-500",
  },
];

const articles = [
  {
    category: "Cybersecurity",
    categoryColor: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    title: "Project GlassWing (Mythos)",
    excerpt:
      "An under-development security intelligence platform exploring transparency and visibility across distributed systems. GlassWing is designed to surface hidden attack surfaces and expose credential exposure patterns — giving defenders the same clarity attackers already have.",
    readTime: "Coming Soon",
    tags: ["Cybersecurity", "Threat Intelligence", "IAM", "Python"],
  },
  {
    category: "Web Development",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    title: "Modern Full-Stack Patterns with Next.js and React",
    excerpt:
      "A deep dive into building performant, maintainable full-stack applications using Next.js App Router, server components, and TypeScript. Covering patterns learned from real enterprise projects across SaaS and LMS platforms.",
    readTime: "8 min read",
    tags: ["Next.js", "React", "TypeScript", "Architecture"],
  },
  {
    category: "Data Science",
    categoryColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    title: "From Raw Data to Real Insight: A Practical Workflow",
    excerpt:
      "How I approach data cleaning, exploratory analysis, and visualization in Python using Pandas and NumPy. Grounded in real project work and coursework from UCLA Extension's Data Science program.",
    readTime: "6 min read",
    tags: ["Python", "Pandas", "Data Analysis", "Visualization"],
  },
  {
    category: "Cybersecurity",
    categoryColor: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    title: "PassGAN: Password Cracking Using Machine Learning",
    excerpt:
      "An exploration of PassGAN, a deep learning model that uses Generative Adversarial Networks to generate password guesses without relying on traditional rule-based cracking methods. The research highlights how AI is shifting the threat landscape for credential security.",
    readTime: "Dark Reading",
    externalUrl: "https://www.darkreading.com/cybersecurity-analytics/passgan-password-cracking-using-machine-learning",
    tags: ["Machine Learning", "GAN", "Password Security", "Threat Research", "Cybersecurity"],
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
            Software Developer &amp; AI Enthusiast
          </p>
          <TypingHeadline />
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto mb-10">
            I build scalable web applications, cloud-native systems, and AI-assisted tools —
            with 10+ years of experience across enterprise software, logistics, and modern frontend development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-lg shadow-sm hover:bg-accent/90 transition-colors duration-200 text-base"
            >
              View Projects
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 font-medium rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200 text-base"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* Carousel */}
      <section className="bg-white dark:bg-slate-900 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
            What I <span className="text-accent">Do</span>
          </h2>
          <Carousel slides={slides} />
        </div>
      </section>

      {/* Articles */}
      <section className="bg-gray-50 dark:bg-gray-950 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
              Featured <span className="text-accent">Articles</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.title}
                className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow duration-200"
              >
                {/* Category + read time */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${article.categoryColor}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{article.readTime}</span>
                </div>

                {/* Title */}
                {"externalUrl" in article ? (
                  <a
                    href={article.externalUrl as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3 leading-snug hover:text-accent transition-colors duration-150"
                  >
                    {article.title} ↗
                  </a>
                ) : (
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3 leading-snug">
                    {article.title}
                  </h3>
                )}

                {/* Excerpt */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 mb-5">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-slate-700">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
