import { Geist, Geist_Mono, Jersey_10 } from "next/font/google";
import localFont from 'next/font/local'

export const Monaco = localFont({
  variable: "--font-monaco",
  src: '../../public/fonts/monaco.ttf'
})

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false
});

export const jersey10 = Jersey_10({
  variable: "--font-jersey-10",
  subsets: ["latin"],
  preload: false,
  weight: '400'
});

