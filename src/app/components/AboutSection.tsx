import { Montserrat } from 'next/font/google';
import Image from 'next/image';

const montserrat = Montserrat({
  weight: ['400', '700'],
  subsets: ['latin'],
});

const founders = [
  {
    name: "Glen Brauer",
    role: "Co-Founder & CEO",
    bio: "Innovator and Business Analyst",
    image: "/glen.jpg"
  },
  {
    name: "Josh Randall",
    role: "Co-Founder & COO",
    bio: "Data analytics professional and data leader",
    image: "/josh.jpg"
  },
  {
    name: "Amit Bhattacharya",
    role: "Co-Founder & CTO",
    bio: "Software Developer and AI Enthusiast",
    image: "/amit.jpg"
  }
];

export default function AboutSection() {
  return (
    <div id="about" className={`w-full md:w-[80%] py-16 px-4 md:px-10 border-t border-gray-800 ${montserrat.className}`}>
      <div className=" items-center w-full">
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0 items-center mb-16 ">
          <div className="text-center md:text-start">
            <h2 className="text-[2rem] md:text-[3rem] font-bold mb-4 text-white">
              About <br /> <span className=" decoration-blue-100 decoration-2 underline-offset-8">Meaningful Innovations</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0">
              We're a team of AI enthusiasts and innovators dedicated to transforming how organizations work with documents and data through Docbot and SARA.
            </p>
          </div>
          <div className="">
            <Image
              src="/milogocropped.png"
              alt="Meaningful Innovations Logo"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 h-full">
            <h3 className="text-xl font-bold mb-4 text-white">Our Mission</h3>
            <p className="text-gray-400 text-sm md:text-lg">
              At Meaningful Innovations, we're committed to making AI technology accessible and practical for businesses of all sizes. Through Docbot and SARA, we create solutions that not only solve complex problems but also deliver tangible value to our users.
            </p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 h-full">
            <h3 className="text-xl font-bold mb-4 text-white">Our Approach</h3>
            <p className="text-gray-400 text-sm md:text-lg">
              We combine cutting-edge AI research with practical business needs to create Docbot and SARA - solutions that are both powerful and easy to use. Our focus on user experience and reliability sets us apart in the industry.
            </p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Academic Partnership</h3>
              <Image
                src="/sfu-seeklogo.png"
                alt="SFU Logo"
                width={60}
                height={60}
                className="object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm md:text-lg">
              We've partnered with Simon Fraser University, Canada's innovation university, to develop cutting-edge solutions tailored for higher education needs. This collaboration ensures our products meet the sophisticated requirements of academic institutions while staying at the forefront of technological advancement.
            </p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 h-full">
            <h3 className="text-xl font-bold mb-4 text-white">Connect With Us</h3>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm md:text-lg">
                Join our professional network to stay updated on our latest innovations, industry insights, and opportunities to collaborate.
              </p>
              <a 
                href="https://www.linkedin.com/company/meaningful-innovations-ca" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-3 text-gray-400 hover:text-blue-400 transition-colors group"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span className="text-sm md:text-lg font-medium">Meaningful Innovations</span>
              </a>
              <p className="text-gray-400 text-sm md:text-lg mt-4">
                Email us at: <a href="mailto:info@meaningfulinnovations.org" className="text-blue-400 hover:text-blue-300">info@meaningfulinnovations.org</a>
              </p>
              <p className="text-gray-400 text-sm md:text-lg">
                Based in Vancouver, British Columbia, Canada
              </p>
            </div>
          </div>
        {/* <div className="space-y-6">
        </div> */}

        {/* <div className="space-y-8">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-6 text-white">Our Team</h3>
            <div className="space-y-6">
              {founders.map((founder, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{founder.name}</h4>
                    <p className="text-blue-400 text-sm mb-1">{founder.role}</p>
                    <p className="text-gray-400 text-sm">{founder.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
} 