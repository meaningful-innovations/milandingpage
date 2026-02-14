'use client';

import { Montserrat } from 'next/font/google';
import Link from 'next/link';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function PrivacyPolicy() {
  return (
    <main className={`min-h-screen bg-gray-900 py-0 ${montserrat.className} `}>
      <div className="max-w-screen mx-auto px-0 sm:px-0 lg:px-0">
        <div className="bg-white shadow-xl">
          <div className="sticky top-0 bg-white z-10 p-10 pt-16 pb-4 border-b overflow-x-hidden">
            <Link 
                href="/" 
                className="text-blue-600 hover:text-blue-800 flex items-center gap-2 mb-4 text-sm md:text-base"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 md:w-5 md:h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Back to Home
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Privacy Policy
              </h1>
              <p className="text-sm md:text-base text-gray-600 mt-1">
                Effective Date: June 1, 2025 | Version: 1.0
              </p>
            </div>
          </div>

          <div className="prose prose-sm max-w-none text-gray-600 p-10 pt-8 text-sm md:text-base">
            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">1. Scope</h2>
              <p>
                This Privacy Policy applies to all users of the Meaningful Innovations platform, whether accessed through our web interface, integrations, or other authorized channels. By using our platform, you consent to the practices described in this policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">2. Definitions</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>"Personal Information"</strong> means any information that can identify an individual, such as name, email address, or IP address.</li>
                <li><strong>"Platform"</strong> refers to the Meaningful Innovations web application, its integrations, and affiliated services.</li>
                <li><strong>"User"</strong> refers to any individual who accesses or interacts with the platform.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">3. Information We Collect</h2>
              <p className="mb-4">We collect the following types of personal information:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Account Information:</strong> Name, email address, and organizational affiliation.</li>
                <li><strong>Usage Data:</strong> Interactions with the platform, search queries, and page views.</li>
                <li><strong>Technical Data:</strong> IP address, browser type, operating system, and session identifiers.</li>
                <li><strong>Communication Data:</strong> Messages sent through the platform and support inquiries.</li>
                <li><strong>Optional Data:</strong> Event registrations, preference settings, and feedback submissions.</li>
              </ul>
              <p className="mt-4">
                We do not knowingly collect sensitive personal information (e.g., health, biometric, or government ID data) unless explicitly required and disclosed.
              </p>
              <p className="mt-2">
                We do not knowingly collect information from individuals under the age of 13. If we become aware that such data has been collected, we will take steps to delete it.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">4. How We Use Your Information</h2>
              <p className="mb-4">We may use your personal information for the following purposes:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>To create and manage user accounts</li>
                <li>To deliver platform functionality and services</li>
                <li>To provide customer support and respond to inquiries</li>
                <li>To analyze user behavior and improve the platform</li>
                <li>To manage event registrations and communications</li>
                <li>To process payments (if applicable)</li>
                <li>To send optional promotional communications (opt-out available)</li>
                <li>To provide AI-powered features securely via third-party APIs</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">5. Data Hosting and Storage</h2>
              <p>
                Our primary infrastructure is hosted on BCNET's EduCloud, a secure cloud service located in Canada. This ensures that the core platform data remains subject to Canadian privacy protections, including the Freedom of Information and Protection of Privacy Act (R.S.B.C. 1996, c. 165).
              </p>
              <p className="mt-2">
                Some features may rely on third-party services that store or process data outside of Canada. We take steps to ensure these providers maintain comparable privacy standards.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">6. Third-Party Services</h2>
              <p className="mb-4">We integrate with the following external service providers:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>MongoDB Atlas – database hosting</li>
                <li>Vercel – frontend hosting and deployment</li>
                <li>Pinecone – vector database for AI search</li>
                <li>Cloudflare R2 – secure file and asset storage</li>
                <li>OpenAI API – natural language processing and AI features</li>
              </ul>
              <p className="mt-4">
                These providers are subject to their own privacy policies. We encourage users to review them:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><a href="https://www.mongodb.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">MongoDB Atlas</a></li>
                <li><a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">Vercel</a></li>
                <li><a href="https://www.pinecone.io/privacy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">Pinecone</a></li>
                <li><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">Cloudflare</a></li>
                <li><a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">OpenAI</a></li>
              </ul>
              <p className="mt-4">
                Note on AI Features: Prompts and interactions processed by the OpenAI API are not used to train OpenAI's models and are handled securely via API.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">7. Disclosure of Information</h2>
              <p className="mb-4">We do not sell or rent your personal information. We may disclose information in the following circumstances:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>With service providers acting on our behalf to deliver platform functionality</li>
                <li>When required by law, regulation, or court order</li>
                <li>In the event of a corporate restructuring, merger, or acquisition (with prior notice)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">8. Data Retention</h2>
              <p>
                We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy or as required by law. Users may request deletion of their data, subject to legal or operational constraints.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">9. Your Rights</h2>
              <p className="mb-4">Under applicable Canadian privacy laws, you have the right to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Access the personal information we hold about you</li>
                <li>Request corrections or deletions</li>
                <li>Withdraw consent for certain types of processing</li>
                <li>File a complaint with a relevant privacy commissioner</li>
              </ul>
              <p className="mt-4">
                To exercise these rights, please contact us (see Section 13).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">10. Security Measures</h2>
              <p>
                We implement technical and organizational safeguards to protect your data against unauthorized access, loss, or misuse. While we strive for high standards of security, no internet transmission is ever 100% secure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">11. Cookies and Tracking Technologies</h2>
              <p>
                Our platform may use cookies or similar technologies to enhance your experience, analyze usage, and remember preferences. Users can adjust browser settings to manage cookie behavior.
                If required, a cookie consent banner will be presented upon first use.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">12. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically. When changes are made, the "Effective Date" and version number will be updated. Significant changes will be communicated via email or in-platform notifications.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">13. Contact Us</h2>
              <p className="mb-2">For questions or concerns regarding this policy or your personal information, contact:</p>
              <p>
                Joshua Randall<br />
                Email: jrandall@meaningfulinnovations.org
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
} 