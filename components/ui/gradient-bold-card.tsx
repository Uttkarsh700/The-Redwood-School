import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GradientBlobCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GradientBlobCard({ children, className }: GradientBlobCardProps) {
  return (
    <article className={cn(
      "isolate overflow-hidden rounded-[14px] shadow-[0_4px_16px_-8px_#14111145]",
      className
    )}>
      {children}
    </article>
  );
}
