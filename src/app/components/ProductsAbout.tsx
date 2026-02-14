import { Montserrat } from 'next/font/google';
import Link from 'next/link';

const montserrat = Montserrat({
  weight: ['400', '700'],
  subsets: ['latin'],
});

const stats = [
  {
    value: "99.9%",
    label: "Uptime"
  },
  {
    value: "50ms",
    label: "Response Time"
  },
  {
    value: "24/7",
    label: "Support"
  }
];

export default function ProductsAbout() {
  return (
    <div id="products-about" className={`w-full md:w-[80%] py-16 px-4 md:px-10 border-t border-gray-800 ${montserrat.className}`}>
      <div className="md:text-start text-center mb-10">
        <h2 className="text-[3rem] md:text-[4rem] font-bold mb-4 text-white">
        Our <span className=" decoration-blue-100 decoration-2 underline-offset-8"> Products</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl md:text-start text-center max-w-2xl md:max-w-full mx-auto md:mx-0">
          Engage, SARA, and Docbot - Procedure health & crowd feedback, data, and documents
        </p>
      </div>

      {/* Engage Section */}
      <div className="mb-16">
        <div className="text-start mb-8 " >
          <div className="flex items-center gap-6 mb-2">
            <Link href="/engage" target="_blank" className="text-[5rem] font-bold text-white hover:text-blue-500 transition-all duration-300">Engage</Link>
            <Link 
              href="/engage" 
              className="px-2 py-2 bg-black border-2 border-blue-600 hover:border-blue-500 hover:bg-gray-900 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-sm "
            >
              Visit Site
            </Link>
          </div>
          <p className="text-blue-600 font-semibold text-lg">See the Engage</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Procedure Health at a Glance</h4>
            <p className="text-gray-400 text-sm">
              Colour-coded health (green to red) of procedures within and across departments—like an air quality map for your org. Leadership sees what they couldn&apos;t before.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Crowd-Sourced Feedback</h4>
            <p className="text-gray-400 text-sm">
              Staff rate, rank, and recommend. One place to collect feedback from hundreds of employees. Engagement points, AI summaries, saved views for meetings.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Built for Higher Ed</h4>
            <p className="text-gray-400 text-sm">
              Born from conversations with CIOs and VPs focused on efficiency. Process visualization and crowd feedback in one seamless experience—no single product does both.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Who-Does-What & Onboarding</h4>
            <p className="text-gray-400 text-sm">
              See how procedures connect across departments. New staff get clarity; recommendations don&apos;t go unnoticed. Strong governance, Canadian-grown.
            </p>
          </div>
        </div>
      </div>

      {/* SARA Section */}
      <div className="mb-16">
        <div className="text-start mb-8 ">
          <div className="flex items-center gap-6 mb-2">
            <Link href="/sara" target="_blank" className="text-[5rem] font-bold text-white hover:text-green-500 transition-all duration-300">SARA</Link>
            <Link 
              href="/sara" 
              className="px-2 py-2 bg-black border-2 border-green-600 hover:border-green-500 hover:bg-gray-900 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-sm "
            >
              Visit Site
            </Link>
          </div>
          <p className="text-green-600 font-semibold text-lg">Simple Automated Reporting Assistant</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Data Analysis Intelligence</h4>
            <p className="text-gray-400 text-sm">
              Advanced AI-powered analytics that transforms complex data into actionable insights and research findings.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Interactive Insights</h4>
            <p className="text-gray-400 text-sm">
              Provides interactive dashboards and real-time analytics to help you make data-driven decisions.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Natural Language Queries</h4>
            <p className="text-gray-400 text-sm">
              Ask questions about your data in plain English and get intelligent, contextual responses and visualizations.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Collaborative Research</h4>
            <p className="text-gray-400 text-sm">
              Share insights, collaborate on analysis, and build knowledge repositories with your research team.
            </p>
          </div>
        </div>
      </div>

      {/* Docbot Section */}
      <div className="mb-16">
        <div className="text-start mb-8">
          <h3 className="text-[5rem] font-bold text-white mb-2">Docbot</h3>
          <p className="text-blue-600 font-semibold text-lg">Artificial Intelligence RAG Bot</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Advanced RAG Technology</h4>
            <p className="text-gray-400 text-sm">
              State-of-the-art Retrieval Augmented Generation system ensures accurate and contextually relevant responses from your documents.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Enterprise Ready</h4>
            <p className="text-gray-400 text-sm">
              Designed for scale and reliability, handling millions of queries with consistent performance for organizations of any size.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Multi-Format Support</h4>
            <p className="text-gray-400 text-sm">
              Supports PDFs, Word documents, text files, and more with intelligent content extraction and processing.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Secure & Private</h4>
            <p className="text-gray-400 text-sm">
              Enterprise-grade security with data encryption, access controls, and compliance with industry standards.
            </p>
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      {/* <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-8">Trusted Performance</h3>
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
} 