
import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 2xl:px-16 ${className}`}
    >
      {children}
    </div>
  );
}
