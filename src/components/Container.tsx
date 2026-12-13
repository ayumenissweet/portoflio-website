import type { ReactNode } from "react";

const containerClasses = "mx-auto w-full max-w-7xl px-6 sm:px-10 md:px-12 lg:px-16 xl:px-32";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`${containerClasses} ${className}`}>{children}</div>;
}
