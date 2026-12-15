'use client';

import { PixelBox } from './pixelBox';
//import { PixelButton } from './PixelButton';
import { PixelIcon } from './pixelIcon';
import styles from './pixelWindow.module.css';
import type { CSSProperties, ElementType, HTMLAttributes } from 'react';
import Link from 'next/link';


const isExternal = (href: string) => /^(https?:)?\/\/|^mailto:|^tel:/.test(href);

function TitleLink({ href, children }: { href: string; children: React.ReactNode }) {
  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.mainLink}>
      {children}
    </a>
  ) : (
    <Link href={href} className={styles.mainLink}>{children}</Link>
  );
}

export interface PixelWindowProps extends HTMLAttributes<HTMLElement> {
  border?:string;
  title?:string;
  top?: React.ReactNode;
  body?: React.ReactNode;
  href?: string
}

export function PixelWindow({ 
  border="var(--px-border-window)", 
  title="", 
  top, body, href, style,...rest
}: PixelWindowProps) {
  const vars = {
    ...style,
  } as CSSProperties;

  return (
    <PixelBox 
      border={border}
      slice={[27, 9, 10, 9]}
      padding={4}
      className={`${styles.window} ${href ? styles.linked : ''}`}
      style={vars} 
      {...rest}
    >
      <div className={styles.bar}>
        <PixelIcon src="/ui/icon.png" size={[17,11]}></PixelIcon>
        <span className={styles.title}>
          {href ? <TitleLink href={href}>{title}</TitleLink> : title}
        </span>
        {top}
      </div>
      <div className={styles.body}>{body}</div>
    </PixelBox>
  );
}