
import React, { ReactNode } from "react";
import Navbar from "./Navbar";
import { Toaster } from "@/components/ui/toaster";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-auction-light border-t py-6">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AuctionPulse. All rights reserved.
        </div>
      </footer>
      <Toaster />
    </div>
  );
};

export default MainLayout;
