import { Montserrat } from 'next/font/google';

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

export default function DocBotAbout() {
  return (
    <div id="docbot-about" className={`w-full md:w-[80%] py-16 px-4 md:px-10 border-t border-gray-800 ${montserrat.className}`}>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Why Choose <span className="underline decoration-blue-100 decoration-2 underline-offset-8">Docbot</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          Built with cutting-edge technology to deliver exceptional performance and reliability
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Advanced RAG Technology</h3>
            <p className="text-gray-400">
              Our state-of-the-art Retrieval Augmented Generation system ensures accurate and contextually relevant responses, making Docbot one of the most intelligent document assistants available.
            </p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Enterprise Ready</h3>
            <p className="text-gray-400">
              Designed for scale and reliability, Docbot handles millions of queries with consistent performance, making it the perfect solution for organizations of any size.
            </p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Continuous Learning</h3>
            <p className="text-gray-400">
              Docbot continuously improves its understanding and responses through advanced machine learning algorithms, ensuring better results over time.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Trusted by Industry Leaders</h3>
            <p className="text-gray-400 mb-4">
              Join the growing list of organizations that trust docBot for their document processing needs.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="text-gray-400 text-sm">Healthcare</div>
              <div className="text-gray-400 text-sm">Finance</div>
              <div className="text-gray-400 text-sm">Legal</div>
              <div className="text-gray-400 text-sm">Education</div>
              <div className="text-gray-400 text-sm">Technology</div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
} 