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
      <div className="text-start mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-400">
        Our <span className=" decoration-blue-100 decoration-2 underline-offset-8">Flagship Products</span>
        </h2>
        {/* <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          Docbot and SARA - Two powerful AI solutions designed to transform how you work with documents and data
        </p> */}
      </div>

      {/* Docbot Section */}
      <div className="mb-16">
        <div className="text-start mb-8">
          <h3 className="text-[5rem] font-bold text-white mb-2">Docbot</h3>
          <p className="text-blue-600 font-semibold text-lg">Artificial Intelligence RAG Bot</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <h4 className="text-lg font-bold text-white mb-3">Continuous Learning</h4>
            <p className="text-gray-400 text-sm">
              Continuously improves understanding and responses through advanced machine learning algorithms.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Multi-Format Support</h4>
            <p className="text-gray-400 text-sm">
              Supports PDFs, Word documents, text files, and more with intelligent content extraction and processing.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Real-time Processing</h4>
            <p className="text-gray-400 text-sm">
              Instant document analysis and query responses with sub-second latency for optimal user experience.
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

      {/* SARA Section */}
      <div className="mb-16">
        <div className="text-start mb-8 " >
          <Link href="/sara" target="_blank" className="text-[5rem] font-bold text-white mb-2 hover:text-green-500 transition-all duration-300">SARA</Link>
          <p className="text-green-600 font-semibold text-lg">Simple Automated Reporting Assistant</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Data Analysis Intelligence</h4>
            <p className="text-gray-400 text-sm">
              Advanced AI-powered analytics that transforms complex data into actionable insights and research findings.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Research Automation</h4>
            <p className="text-gray-400 text-sm">
              Automates research processes, data collection, and analysis to accelerate your research workflows.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Interactive Insights</h4>
            <p className="text-gray-400 text-sm">
              Provides interactive dashboards and real-time analytics to help you make data-driven decisions.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
            <h4 className="text-lg font-bold text-white mb-3">Predictive Analytics</h4>
            <p className="text-gray-400 text-sm">
              Machine learning models that predict trends, patterns, and outcomes from your data with high accuracy.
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