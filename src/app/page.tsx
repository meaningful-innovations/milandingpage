import Image from "next/image";
import { Sidepanel } from "./components/Sidepanel";
import SearchUI from "./components/SearchUI";
import { NoAccountPrompt } from "./components/NoAccountPrompt";
import Link from "next/link";
import { GeistMono } from 'geist/font/mono';
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  weight: ['400', '700'],
  subsets: ['latin'],
});

export default function Home() {
  return (
    <div className={`min-h-[100vh] w-full flex flex-col gap-[50px] md:gap-[100px] items-center justify-center p-4 md:p-0 ${roboto.className}`}>
        {/* <h1>Welcome {session.user.name}</h1> */}
        {/* <Link href="/userinfo">User Info</Link> */}
        {/* <SignOutButton /> */}
        {/* <Sidepanel />
        <SearchUI /> */}
        {/* <NoAccountPrompt /> */}
        <div className="flex flex-row gap-2 justify-center items-center" >
          <Image src="/milogocropped.png" alt="Meaningful Innovations" width={80} height={80} className="w-[60px] h-[60px] md:w-[100px] md:h-[100px]" />
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold">meaningful</h1>
            <h1 className="text-xl md:text-2xl font-bold">innovations</h1>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:gap-10 p-4 md:p-10 w-full md:w-[80%] text-gray-500">
          <h1 className="text-lg md:text-xl border-b border-gray-800 md:text-start text-center italic">Founded By</h1>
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
            {/* <Link href="/db">
              <h1>SARA</h1>
            </Link> */}
          </div>
        </div>

        {/* <UploadDocument/> */}
      </div>
  );
}
