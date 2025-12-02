import type { ReactNode } from "react";

interface AppProps {
  children: ReactNode;
}

export default function Layout({ children }: AppProps) {
  return (
    <div className="w-full  mx-auto px-4 box-border">
      {children}
    </div>
  );
}
