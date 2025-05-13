import Link from "next/link";
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  weight: ['400', '700'],
  subsets: ['latin'],
});

export default function FoundersSection() {
  return (
    <div className={`flex flex-col gap-6 md:gap-10 p-4 md:p-10 w-full md:w-[80%] text-gray-500 ${montserrat.className}`}>
      <h1 className="text-lg md:text-xl border-b border-gray-800 md:text-start text-center font-bold">Founded By</h1>
      <div className="flex flex-col md:flex-row gap-4 md:gap-0 md:justify-between w-full">
        <Link href="https://www.linkedin.com/in/glen-brauer/" target="_blank" className="hover:text-white transition-all duration-300 text-center md:text-left hover:underline">
          <h1 className="text-base md:text-lg">Glen Brauer</h1>
        </Link>
        <Link href="https://www.linkedin.com/in/josh-randall-ca/" target="_blank" className="hover:text-white transition-all duration-300 text-center md:text-left hover:underline">
          <h1 className="text-base md:text-lg">Josh Randall</h1>
        </Link>
        <Link href="https://www.linkedin.com/in/amit-bhattacharya-551aa6202/" target="_blank" className="hover:text-white transition-all duration-300 text-center md:text-left hover:underline">
          <h1 className="text-base md:text-lg">Amit Bhattacharya</h1>
        </Link>
      </div>
    </div>
  );
} 