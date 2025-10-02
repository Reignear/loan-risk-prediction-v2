import React from "react";
import NavBar from "../components/NavBar";

interface MainLayoutProps {
  className?: string;
  children?: React.ReactNode;
}
export default function MainLayout({ children, className }: MainLayoutProps) {
  return (
    <div
      className={`${className || ""} min-h-screen min-w-full `}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.12 0.05 240) 0%, oklch(0.15 0.08 260) 50%, oklch(0.18 0.06 280) 100%)",
      }}
    >
      <div className="sticky top-0 z-50 w-full">
        <NavBar />
      </div>
      <div className="max-w-screen">{children}</div>
    </div>
  );
}
