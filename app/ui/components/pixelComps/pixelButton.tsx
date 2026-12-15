'use client';
import Link from 'next/link';
import { PixelBox, PressedProps, Sides } from './pixelBox';
import { PixelIcon } from './pixelIcon';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import styles from './pixelButton.module.css';



type Own = {
  icon?: string;
  iconColor?: string;
  iconSize?: number | [number, number];
  iconPosition?: 'left' | 'right' | 'only';

  textColor?: string;

  borderSrc?: string;
	slice?: Sides;
  padding?: Sides;
	pressedSpec?: PressedProps;

  children?: ReactNode;
}

type ActionProps = Own &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Own> & { href?: undefined };

type LinkProps = Own &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Own | 'href'> & {
    href: string;
    disabled?: boolean; // anchors have no native disabled
  };
  
export type PixelButtonProps = ActionProps | LinkProps;

const isExternal = (href: string) => /^(https?:)?\/\/|^mailto:|^tel:/.test(href);

export function PixelButton(props: PixelButtonProps) {
  const {
    icon,
    iconColor,
    iconSize = 16,
    iconPosition = 'only',
    textColor = '#2b1b00',

    borderSrc = "var(--px-border-button)",
    slice = [2,2,3,2],
    padding,
    pressedSpec = {pressedSrc:"var(--px-border-button-pressed)"},

    children,
    className,
    ...rest
  } = props;

  const content = (
    <>
      {icon && <PixelIcon className={styles.content} src={icon} color={iconColor} size={iconSize} />}
      {children}
    </>
  );

  // Link mode
  if (props.href !== undefined) {
    const { href, disabled, onClick, target, rel, ...anchorRest } =
      rest as Omit<LinkProps, keyof Own>;
    const external = isExternal(href) || target === '_blank';

    return (
      <PixelBox
        as={external ? 'a' : Link}
        border={borderSrc}
        pressedSpec={pressedSpec}
        padding={padding}
        slice={slice}
        data-pressable={pressedSpec ? '' : undefined}
        className={`${styles.btn} ${className ?? ''}`}
        {...anchorRest}
        href={disabled ? undefined : href}
        target={target}
        rel={external ? (rel ?? 'noopener noreferrer') : rel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          if (disabled) { e.preventDefault(); return; }
          onClick?.(e);
        }}
      >
        {content}
      </PixelBox>
    );
  }
  // Action mode
  const buttonRest = rest as Omit<ActionProps, keyof Own>;
  return (
    <PixelBox 
      as="button" 
      type="button" 
      border={borderSrc}
      pressedSpec={pressedSpec}
      padding={padding}
      slice={slice}
      data-pressable={pressedSpec ? '' : undefined}
      className={`${styles.btn} ${className ?? ''}`}
      {...buttonRest}
    >
      {content}
    </PixelBox>
  );

}