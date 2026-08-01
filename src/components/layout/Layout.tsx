import type { ReactNode } from "react";
import { DesktopNavbar } from "./DesktopNavbar";
import { BottomNav } from "./BottomNav";
import { Footer } from "./Footer";

export function Layout({
  children,
  showBottomNav = true,
  showFooter = true,
  showDesktopNav = true,
  mobileTopPadding = true,
}: {
  children: ReactNode;
  showBottomNav?: boolean;
  showFooter?: boolean;
  showDesktopNav?: boolean;
  mobileTopPadding?: boolean;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showDesktopNav && <DesktopNavbar />}
      <main
        className={`flex-1 w-full ${showDesktopNav ? "md:pt-20" : ""} ${
          mobileTopPadding ? "pt-16 md:pt-20" : ""
        } ${showBottomNav ? "pb-24 md:pb-0" : ""}`}
      >
        {children}
      </main>
      {showFooter && <Footer />}
      {showBottomNav && <BottomNav />}
    </div>
  );
}
