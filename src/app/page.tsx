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
    <div className={`h-[100vh] w-full flex flex-col gap-[100px] items-center justify-center ${roboto.className}`}>
        {/* <h1>Welcome {session.user.name}</h1> */}
        {/* <Link href="/userinfo">User Info</Link> */}
        {/* <SignOutButton /> */}
        {/* <Sidepanel />
        <SearchUI /> */}
        {/* <NoAccountPrompt /> */}
        <div className="flex flex-row gap-2 justify-center items-center" >
          <Image src="/milogocropped.png" alt="Meaningful Innovations" width={100} height={100} />
          <div className="flex flex-col ">
            <h1 className="text-2xl font-bold">meaningful</h1>
            <h1 className="text-2xl font-bold">innovations</h1>
          </div>
        </div>

        <div className="flex flex-col gap-10 p-10 w-[50%] text-gray-500">
          <h1 className="text-xl text-start border-b border-gray-800">Our Products</h1>
          <div className="flex flex-row justify-between w-full">
            <Link href="/db" className="hover:text-white transition-all duration-300">
              <h1>DocBot</h1>
            </Link>
            <Link href="/sfudocbot" className="hover:text-white transition-all duration-300">
              <h1>DocBot SFU Demo</h1>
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
