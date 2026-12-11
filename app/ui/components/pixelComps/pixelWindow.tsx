import { PixelBox } from './pixelBox';
//import { PixelButton } from './PixelButton';
import { PixelIcon } from './pixelIcon';
import styles from './pixelWindow.module.css';
import type { CSSProperties, ElementType, HTMLAttributes } from 'react';


export interface PixelWindowProps extends HTMLAttributes<HTMLElement> {
  border?:string;
  title?:string;
  top?: React.ReactNode;
  body?: React.ReactNode;
}

export function PixelWindow({ 
  border="var(--px-border-window)", 
  title="", 
  top, body, style,...rest
}: PixelWindowProps) {
  const vars = {
    ...style,
  } as CSSProperties;

  return (
    <PixelBox 
      border={border}
      slice={[27, 9, 10, 9]}
      padding={4}
      className={styles.window}
      style={vars} 
      {...rest}
    >
      <div className={styles.bar}>
        <PixelIcon src="/ui/icon.png" size={[17,11]}></PixelIcon>
        <span className={styles.title}>{title}</span>
        {top}
      </div>
      <div className={styles.body}>{body}</div>
    </PixelBox>
  );
}