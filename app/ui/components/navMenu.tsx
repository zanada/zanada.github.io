'use client';

import Link from "next/link";
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
const pages = [{link: "/", name:"Home"},{link: "/projects", name:"Projects"},{link: "/art", name:"Art"}]

import { twMerge } from "tailwind-merge";
import { PixelWindow } from "./pixelComps/pixelWindow";
import styles from "./navMenu.module.css";
import { HTMLAttributes } from "react";

export default function NavMenu({className,...rest}:HTMLAttributes<HTMLElement>) {
	const pathname = usePathname();
	return (
		<PixelWindow className={twMerge(styles.nav,className)} title={"nav"}
			body={<>
				{pages.map(page => (
						<p key={page.name}><Link
						key={page.name}
						href={page.link}
						className={clsx(
							'dark:text-zinc-50 p-0.5', 
							{
								'bg-white text-black': pathname === page.link
							},
							{
								' text-white hover:bg-purple-700': pathname !== page.link
							}
						)}
					>
						{page.name}
					</Link></p>
				))}
				</>
			}
		/>
	);
}