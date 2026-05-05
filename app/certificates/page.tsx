const certifications = [
  {
    title: "Microsoft Python Development",
    issuer: "Microsoft",
    tags: ["Python", "Programming"],
    pdfUrl: "/python-programming-fundamentals.pdf",
  },
  {
    title: "Advanced Python Development",
    issuer: "Microsoft",
    tags: ["Python", "Advanced", "Programming"],
    pdfUrl: "/advanced-python-development.pdf",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI / Coursera",
    tags: ["Machine Learning", "Python", "Data Science"],
    pdfUrl: "/supervised-machine-learning-reg-class.pdf",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI / Coursera",
    tags: ["Neural Networks", "Machine Learning", "AI"],
    pdfUrl: "/advanced-learning-algorithms.pdf",
  },
  {
    title: "Post Graduate Program in Cloud Computing",
    issuer: "Simplilearn",
    tags: ["AWS", "Azure", "Cloud", "DevOps"],
    pdfUrl: "/cloud-computing-simplilearn.pdf",
  },
  {
    title: "Introduction to Linux LFS101",
    issuer: "The Linux Foundation",
    tags: ["Linux", "Command Line", "Open Source", "OS"],
    pdfUrl: "/nami-sharifzadeh-d88c678a-141e-4cf0-a0ce-c46b995d1642-certificate.pdf",
  },
];

const education = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    institution: "Southern Illinois University Edwardsville",
    status: "Completed",
  },
  {
    degree: "Data Science & Data Security Programs",
    institution: "UCLA Extension",
    status: "Currently Pursuing",
  },
];

export default function Certificates() {
  return (
    <div className="container mx-auto px-4 py-8">

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-6">
            Certificates &amp; <span className="text-accent">Education</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Formal education and professional certifications across cloud computing, machine learning, and software development.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="bg-white dark:bg-slate-900 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-10">
            <span className="text-accent">Education</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6"
              >
                <span className={`inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4 ${
                  edu.status === "Currently Pursuing"
                    ? "bg-accent/10 text-accent"
                    : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                }`}>
                  {edu.status}
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">{edu.degree}</h3>
                <p className="text-accent font-medium">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-gray-50 dark:bg-gray-950 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-10">
            Professional <span className="text-accent">Certifications</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 leading-snug">{cert.title}</h3>
                    <p className="text-sm text-accent mt-0.5">{cert.issuer}</p>
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-700">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    View Certificate
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
