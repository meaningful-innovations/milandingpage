"use client";

import { useActionState } from 'react';
import { handleSubmit } from '../../actions/contact';

export default function Contact() {
  const [state, formAction] = useActionState(handleSubmit, null);

  return (
    <section id="contact" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center grid grid-cols-1 lg:grid-cols-2 items-center space-y-16">
          <div className="space-y-4 text-center md:text-start">
            <h2 className="text-2xl md:text-5xl  font-bold text-white">
              Get in Touch
            </h2>
            <p className="text-base md:text-xl text-gray-400 max-w-3xl mx-auto">
              Ready to see the Engage? We&apos;re preparing a pilot with SFU&apos;s School of Medicine and Fraser Health, and exploring expansion in higher education. For CIOs, VPs, and ops leaders who want procedure health at a glance—let&apos;s talk.
            </p>
            <p className="text-base md:text-xl text-gray-400 max-w-3xl mx-auto">
              Our team will get back to you as soon as possible.
            </p>
            <p className="text-base md:text-xl text-white max-w-3xl mx-auto">
              Email: <a href="mailto:info@meaningfulinnovations.org" className="text-blue-500 hover:text-blue-400">info@meaningfulinnovations.org</a>
            </p>
          </div>
          <div className=" gap-16 max-w-full sm:max-w-6xl sm:mx-auto mx-0">
            <div className="bg-gray-900/50 p-8 text-start rounded-2xl border border-gray-800">
              <h3 className="text-xl md:text-2xl text-center md:text-start font-semibold text-white mb-6">Send us a message</h3>
              {state && (
                <div className={`mb-6 p-4 rounded-lg ${
                  state.success
                    ? 'bg-blue-500/20 border border-blue-500/50 text-blue-400'
                    : 'bg-red-500/20 border border-red-500/50 text-red-400'
                }`}>
                  {state.message}
                </div>
              )}
              <form action={formAction} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell us about your procedural improvement needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
