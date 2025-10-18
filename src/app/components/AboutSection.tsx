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
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 ">
          <div className="text-start">
            <h2 className="text-3xl md:text-[3rem] font-bold mb-4 text-white">
              About <br /> <span className=" decoration-blue-100 decoration-2 underline-offset-8">Meaningful Innovations</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0">
              We're a team of AI enthusiasts and innovators dedicated to transforming how organizations work with documents and data through DocBot and SARA.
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
              At Meaningful Innovations, we're committed to making AI technology accessible and practical for businesses of all sizes. Through DocBot and SARA, we create solutions that not only solve complex problems but also deliver tangible value to our users.
            </p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 h-full">
            <h3 className="text-xl font-bold mb-4 text-white">Our Approach</h3>
            <p className="text-gray-400 text-sm md:text-lg">
              We combine cutting-edge AI research with practical business needs to create DocBot and SARA - solutions that are both powerful and easy to use. Our focus on user experience and reliability sets us apart in the industry.
            </p>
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