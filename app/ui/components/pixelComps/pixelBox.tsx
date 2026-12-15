import type { ComponentPropsWithoutRef, CSSProperties, ElementType, HTMLAttributes } from 'react';
import styles from './pixelBox.module.css';

export type Sides = number | [number, number, number, number];

export interface PressedProps extends HTMLAttributes<HTMLElement> {
  pressedSrc: string;
}

type OwnProps = {
  border?: string;   // CSS value, e.g. 'var(--px-border-window)'
  slice?: Sides;
  padding?: Sides;
  pressedSpec?: PressedProps;
}

export type PixelBoxProps<T extends ElementType = 'div'> = { as?: T } & OwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof OwnProps | 'as'>;

const toSides = (s: Sides) => (Array.isArray(s) ? s : [s, s, s, s]);

export function PixelBox<T extends ElementType='div'>({
  as,
  border = 'var(--px-border-window)',
  slice = 4,
  padding,
  pressedSpec,
  className,
  style,
  ...rest
}: PixelBoxProps<T>) {
  const Tag: ElementType = as ?? 'div';

  if (padding === undefined) padding = slice;
	const [st, sr, sb, sl] = toSides(slice);
	const [pt, pr, pb, pl] = toSides(padding);
  const vars = {
    '--frame-border': border,
    '--frame-st': st,
    '--frame-sr': sr,
    '--frame-sb': sb,
    '--frame-sl': sl,
    '--frame-pt': pt,
    '--frame-pr': pr,
    '--frame-pb': pb,
    '--frame-pl': pl,
    '--frame-border-pressed': pressedSpec?.pressedSrc,
    ...style,
  } as CSSProperties;

  return (
    <Tag className={`${styles.box} ${className ?? ''}`} style={vars} {...rest} />
  );
}