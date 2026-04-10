"use client";

import { useActionState } from "react";
import { sendMessage, ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
          <svg className="w-7 h-7 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Message sent!</h3>
        <p className="text-gray-600 dark:text-gray-400">Thanks for reaching out — I&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-9 md:space-y-10">
      {/* Name */}
      <div className="space-y-2">
        <label htmlFor="name" className="block text-base md:text-lg font-medium">
          What&apos;s your name?
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your name"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400 transition-all duration-200 text-base"
        />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-base md:text-lg font-medium">
          What&apos;s your email address?
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="hello@example.com"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400 transition-all duration-200 text-base"
        />
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label htmlFor="message" className="block text-base md:text-lg font-medium">
          What&apos;s your question?
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Enter your message here..."
          rows={5}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400 resize-y min-h-[120px] transition-all duration-200 text-base"
        />
      </div>

      {/* Error */}
      {state.status === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.message}</p>
      )}

      {/* Submit */}
      <div className="pt-4">
        <button
          type="submit"
          disabled={pending}
          className="px-7 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 text-base md:text-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
