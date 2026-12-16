import type { Metadata } from "next";
import "./globals.css";
import { Monaco, jersey10 } from "./ui/fonts";
import NavMenu from "./ui/components/navMenu";


export const metadata: Metadata = {
  title: "Saaz",
  description: "My personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${Monaco.variable} ${jersey10.variable} min-h-screen flex flex-col  items-center`}
      >
        <header className="w-full flex justify-center"> </header>
        <div className="self-stretch flex flex-row  items-start">
          <aside className="bg-blue-500 sticky top-[32px] pl-[32px] mt-40 flex flex-col items-stretch gap-4">
            <NavMenu/>
          </aside>
          <div className=" grow self-stretch flex flex-col  items-center">
            {children}
          </div>
        </div>
        <footer><p className="text-neutral-600 mb-4">©2026 Saaz Ramsubhag</p></footer>
      </body>
    </html>
  );
}


{/* <aside className="h-full w-45 ml-8 absolute top-0 left-0 bottom-0 bg-amber-400 ">
  <aside className="bg-blue-500 sticky top-[32px] mt-60 h-lvh flex flex-col items-stretch gap-4">
    <NavMenu/>
  </aside>
</aside> */}

{/* <div className="relative self-stretch flex flex-row  items-center"></div> */}