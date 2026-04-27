import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Props = {
  id: string;
  className?: string;
  children: ReactNode;
  full?: boolean;
};

export function Section({ id, className, children, full = false }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full px-6 md:px-12 lg:px-20",
        full ? "min-h-screen flex items-center" : "py-24 md:py-32",
        className
      )}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, num }: { children: ReactNode; num?: string }) {
  return (
    <div className="eyebrow flex items-center gap-3 mb-6">
      {num && <span className="text-muted-2">{num}</span>}
      <span>{children}</span>
    </div>
  );
}
