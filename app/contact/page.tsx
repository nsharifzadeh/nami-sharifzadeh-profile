import Image from "next/image";

export default function Contact() {
  return (

    <div className="container mx-auto px-4 py-8">


      <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-slate-900">
        {/* Hero / Talk to Me section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-16 px-4 sm:px-6 md:px-8 lg:px-10 py-10 md:py-12 max-w-6xl mx-auto items-center">
          {/* Text content - left on desktop */}
          <div className="order-2 lg:order-1 space-y-6 md:space-y-8 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Talk to <span className="text-accent">Me!</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              I&apos;d love to hear from you! Feel free to reach out via email, social media, GitHub, LinkedIn, or the form below.
            </p>

            {/* Social / Contact buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              {/* Email */}
              <a
                href="mailto:nami.sharifzadeh@gmail.com"  // ← replace with your actual email
                className={`
          inline-flex items-center gap-2 px-5 py-2.5 
          bg-accent text-accent-fg 
          font-medium rounded-lg shadow-sm 
          hover:bg-accent/90 transition-colors duration-200
        `}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Email Me
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/nsharifzadeh"
                target="_blank"
                rel="noopener noreferrer"
                className={`
          inline-flex items-center gap-2 px-5 py-2.5 
          bg-gray-900 text-white dark:bg-gray-800 
          font-medium rounded-lg shadow-sm 
          hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors duration-200
        `}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/nami-sharifzadeh-24287165"
                target="_blank"
                rel="noopener noreferrer"
                className={`
          inline-flex items-center gap-2 px-5 py-2.5 
          bg-[#0a66c2] text-white 
          font-medium rounded-lg shadow-sm 
          hover:bg-[#004182] transition-colors duration-200
        `}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Image - right on desktop */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-none">
              <Image
                src="/PebblePeople.png"
                alt="Friendly pebble people characters saying hello"
                width={600}
                height={500}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900">
        {/* Form section from previous response */}
        <div className="flex flex-col lg:flex-row gap-10 md:gap-12 lg:gap-16 px-4 sm:px-6 md:px-8 lg:px-10 py-10 md:py-12 max-w-6xl mx-auto">
          {/* Form side */}
          <div className="flex-1 order-2 lg:order-1">
            <form className="space-y-9 md:space-y-10">
              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-base md:text-lg font-medium"
                >
                  What&apos;s your name?
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className={`
            w-full px-4 py-3 
            border border-gray-300 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            placeholder:text-gray-400
            transition-all duration-200
            text-base
          `}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-base md:text-lg font-medium"
                >
                  What&apos;s your email address?
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="hello@example.com"
                  className={`
            w-full px-4 py-3 
            border border-gray-300 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            placeholder:text-gray-400
            transition-all duration-200
            text-base
          `}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block text-base md:text-lg font-medium"
                >
                  What&apos;s your question?
                </label>
                <textarea
                  id="message"
                  placeholder="Enter your message here..."
                  rows={5}
                  className={`
            w-full px-4 py-3 
            border border-gray-300 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            placeholder:text-gray-400
            resize-y min-h-[120px]
            transition-all duration-200
            text-base
          `}
                />
              </div>

              {/* Optional: submit button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className={`
            px-7 py-3 bg-blue-600 text-white 
            font-medium rounded-lg shadow-md
            hover:bg-blue-700 active:bg-blue-800
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            transition-all duration-200
            text-base md:text-lg
          `}
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Image side */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2 lg:w-5/12 xl:w-2/5">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-none">
              <Image
                src="/BigShoe.png"
                alt="Big Shoe illustration"
                width={500}
                height={500}
                className="w-full h-auto object-contain drop-shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>


    </div>
  )

}