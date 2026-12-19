import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Milliseconds to wait after the element enters the viewport, for staggering siblings. */
  delay?: number;
  variant?: "up" | "scale" | "left" | "right";
};

/** Fades and slides its children in the first time they scroll into view (styles in styles.css). */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  variant = "up",
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={cn(inView && "is-in", className)}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-medium text-muted-foreground", className)}>{children}</p>;
}
