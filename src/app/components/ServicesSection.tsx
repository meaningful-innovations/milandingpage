import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  weight: ['400', '700'],
  subsets: ['latin'],
});

const services = [
  {
    title: "DocBot - Intelligent Document Assistant",
    description: "DocBot leverages advanced RAG technology to deeply understand your documents, extracting context and meaning to provide accurate, relevant responses to your queries.",
    features: ["Context-aware responses", "Multi-document analysis", "Semantic understanding"],
    color: "text-green-400"
  },
  {
    title: "SARA - Smart Analytics & Research Assistant",
    description: "SARA transforms complex data into actionable insights through advanced AI-powered analytics, automating research processes and providing interactive dashboards.",
    features: ["Data analysis intelligence", "Research automation", "Interactive insights"],
    color: "text-blue-400"
  },
  {
    title: "Seamless Integration & Deployment",
    description: "Both DocBot and SARA integrate seamlessly into your existing workflows. Deploy with simple implementation and enjoy cross-platform support with customizable interfaces.",
    features: ["One-line implementation", "Customizable interfaces", "Cross-platform support"],
    color: "text-purple-400"
  }
];

export default function ServicesSection() {
  return (
    <div id="services-section" className={`w-full md:w-[80%] py-16 px-4 md:px-10 border-t border-gray-800 ${montserrat.className}`}>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Introducing Our <span className="underline decoration-blue-100 decoration-2 underline-offset-8">Flagship Products</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          DocBot and SARA - Two powerful AI solutions that transform how you work with documents and data
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index}
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300"
          >
            <h3 className={`text-xl font-bold mb-4 ${service.color}`}>{service.title}</h3>
            <p className="text-gray-400 mb-6">{service.description}</p>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="text-gray-300 flex items-center">
                  <svg 
                    className="w-4 h-4 mr-2 text-blue-500" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M5 13l4 4L19 7" 
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* <div className="mt-16 text-center">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300">
          Try Docbot Now
        </button>
      </div> */}
    </div>
  );
} 