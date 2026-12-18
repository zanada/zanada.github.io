import ExportedImage from "next-image-export-optimizer";
import Link from "next/link";
import ProjectList from "./ui/components/projectList";
import ImageGallery from "./ui/components/imageGallery";
import { artData } from "./lib/art-imports";
import { PixelButton } from "./ui/components/pixelComps/pixelButton";

import githubLogo from "../public/GitHub_Invertocat_Black.svg";
import itchLogo from "../public/itchio-textless-black.svg";

export default function Home() {
  return (
    <main className="flex gap-10 w-full max-w-3xl flex-col items-center justify-between  bg-transparent sm:items-start px-10 pb-5">
      <div className="flex w-full flex-col items-stretch gap-4 text-center text-neutral-700 dark:text-zinc-400">
        <h1 className="text-center  text-5xl  font-normal tracking-tight text-foreground dark:text-secondary-100 pt-5 mt-35">
          Hi, I'm <span className="text-brand-600 font-bold text-[100%]">Saaz</span>
        </h1>
        <p>
          I'm a developer and recent graduate of Computer Science at the University of Waterloo. I love making games and have participated in a game jam every 4 months for the last 3 years. In addition to programming and design, I make pixel art in my spare time and am always eager to incorporate it into my games.
        </p>
      </div>
      <div className="w-full flex flex-col gap-4 text-neutral-700 font-normal sm:flex-col">
        <h1 className="text-center tracking-tight text-foreground dark:text-secondary-100">
          Projects
        </h1>
        <ProjectList top={4}/>
        <PixelButton className="h-8 self-center min-w-30">View More</PixelButton>
      </div>
      <div className="w-full flex flex-col gap-4 text-neutral-700 font-normal sm:flex-col">
        <h1 className="text-center tracking-tight text-foreground dark:text-secondary-100">
          Art
        </h1>
        <ImageGallery 
          images={artData.sort((a,b) => b.created.getTime() - a.created.getTime()).slice(0,8)} 
          targetHeight={240} 
          spacing = {10}
        />
      </div>
      <div className="w-full flex flex-col gap-4 text-neutral-700 font-normal sm:flex-col">
        <h1 className="text-center text-2xl font-semibold tracking-tight text-foreground dark:text-secondary-100">
          Links
        </h1>
        <div className="flex flex-row w-full justify-center gap-8"> 
          <a 
            href="https://github.com/zanada"
            className="flex flex-row  gap-1 items-center text-brand-600"> 
            <ExportedImage
              width={20}
              height={20}
              src={githubLogo}
              alt="Github Logo"
              unoptimized 
              placeholder="empty"
            />
            <p className="text-center underline">GitHub</p>
          </a>
          <a 
            href="https://zanada.itch.io/"
            className="flex flex-row  gap-1 items-center"> 
            <ExportedImage
              width={20}
              height={20}
              src={itchLogo}
              alt="Itch.io Logo"
              unoptimized
              placeholder="empty"
            />
            <p className="text-center  underline">Itch.io</p>
          </a>
        </div>
      </div>
      
    </main>
  );
}
