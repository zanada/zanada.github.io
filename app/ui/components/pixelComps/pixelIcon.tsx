import type { CSSProperties, HTMLAttributes } from 'react';
import styles from './pixelIcon.module.css';

export interface PixelIconProps extends HTMLAttributes<HTMLSpanElement> {
  src: string;
  size?: number | [number, number];
  /** If set, recolor the icon as if it was a mask */
  color?: string;
  /** Provide for meaningful standalone icons; omit for decorative ones */
  label?: string;
}

export function PixelIcon({
  src, size = 16, color, label, className, style, ...rest
}: PixelIconProps) {
  size = Array.isArray(size) ? size : [size, size];
  const [w, h] = size;
  
  const vars = {
    '--icon-src': `url(${src})`,
    '--icon-width': w,
    '--icon-height': h,
    ...(color ? { '--icon-color': color } : {}),
    ...style,
  } as CSSProperties;

  return (
    <span
      className={`${styles.icon} ${color ? styles.tinted : styles.original} ${className ?? ''}`}
      style={vars}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    />
  );
}