import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "icon-before" | "icon-after" | "plain";
export type ButtonTheme = "white" | "black" | "orange";
export type ButtonFill = "outline" | "filled";

type BaseProps = {
  children: ReactNode;
  /** Where the icon sits relative to the label. */
  variant?: ButtonVariant;
  /** Colour pair. White and outline orange are intended for dark surfaces. */
  theme?: ButtonTheme;
  fill?: ButtonFill;
  /** An icon element (Hugeicons only). Hidden from assistive technology. */
  icon?: ReactNode;
  className?: string;
};

type AnchorProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"a">, "children" | "className" | "href"> & {
    href: string;
    onClick?: () => void;
  };

type ActionProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "children" | "className"> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | ActionProps;

const variantClass: Record<ButtonVariant, string> = {
  "icon-before": styles.iconBefore,
  "icon-after": styles.iconAfter,
  plain: styles.plain,
};

const themeClass: Record<ButtonTheme, string> = {
  white: styles.themeWhite,
  black: styles.themeBlack,
  orange: styles.themeOrange,
};

const fillClass: Record<ButtonFill, string> = {
  outline: styles.outline,
  filled: styles.filled,
};

function classNames(
  variant: ButtonVariant,
  theme: ButtonTheme,
  fill: ButtonFill,
  className?: string,
): string {
  return [
    styles.button,
    variantClass[variant],
    themeClass[theme],
    fillClass[fill],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function ButtonContent({
  variant,
  icon,
  children,
}: Pick<BaseProps, "variant" | "icon" | "children">) {
  return (
    <>
      {icon && variant === "icon-before" ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
      {icon && variant === "icon-after" ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  );
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant = "plain",
      theme = "black",
      fill = "filled",
      icon,
      className,
      children,
      href,
      ...anchorProps
    } = props;

    return (
      <a
        {...anchorProps}
        href={href}
        className={classNames(variant, theme, fill, className)}
      >
        <ButtonContent variant={variant} icon={icon}>
          {children}
        </ButtonContent>
      </a>
    );
  }

  const {
    variant = "plain",
    theme = "black",
    fill = "filled",
    icon,
    className,
    children,
    ...buttonProps
  } = props;

  return (
    <button
      type="button"
      {...buttonProps}
      className={classNames(variant, theme, fill, className)}
    >
      <ButtonContent variant={variant} icon={icon}>
        {children}
      </ButtonContent>
    </button>
  );
}
