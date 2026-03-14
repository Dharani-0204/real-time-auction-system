
import React, { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  Gavel,
  Package,
  Clock,
  Grid2X2,
  Plus,
  Menu,
  X,
  Home,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "./Navbar";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isSellerRoute = location.pathname.includes("seller");
  const isBidderRoute = location.pathname.includes("bidder");

  const currentPath = location.pathname;

  const sellerNavItems = [
    {
      title: "Overview",
      path: "/dashboard",
      icon: <Grid2X2 className="h-5 w-5" />,
    },
    {
      title: "My Auctions",
      path: "/dashboard/my-auctions",
      icon: <Package className="h-5 w-5" />,
    },
    {
      title: "Create Auction",
      path: "/create-auction",
      icon: <Plus className="h-5 w-5" />,
    },
  ];

  const bidderNavItems = [
    {
      title: "Overview",
      path: "/dashboard",
      icon: <Grid2X2 className="h-5 w-5" />,
    },
    {
      title: "My Bids",
      path: "/my-bids",
      icon: <Gavel className="h-5 w-5" />,
    },
    {
      title: "Upcoming Auctions",
      path: "/auctions/upcoming",
      icon: <Clock className="h-5 w-5" />,
    },
  ];

  const navItems = user?.role === "seller" ? sellerNavItems : bidderNavItems;

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        {/* Sidebar for larger screens */}
        <div className="hidden md:block w-64 bg-sidebar border-r min-h-[calc(100vh-4rem)]">
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-lg font-semibold px-4 mb-2">
                {user?.role === "seller" ? "Seller Dashboard" : "Bidder Dashboard"}
              </h2>
            </div>
            <nav className="space-y-1">
              <Link 
                to="/" 
                className={cn(
                  "flex items-center gap-3 rounded-md px-4 py-2 text-sm",
                  "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Home className="h-5 w-5" />
                Home
              </Link>
              
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-4 py-2 text-sm",
                    currentPath === item.path
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  {item.icon}
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile sidebar toggle */}
        <div className="md:hidden fixed bottom-4 right-4 z-10">
          <Button
            size="icon"
            onClick={toggleSidebar}
            className="h-12 w-12 rounded-full shadow-lg bg-auction-primary hover:bg-auction-primary/90"
          >
            {isSidebarOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile sidebar */}
        {isSidebarOpen && (
          <div className="md:hidden fixed inset-0 z-20 bg-black bg-opacity-50" onClick={toggleSidebar}>
            <div className="absolute bottom-20 right-4 bg-white rounded-lg shadow-xl w-56" onClick={(e) => e.stopPropagation()}>
              <div className="p-4">
                <nav className="space-y-1">
                  <Link 
                    to="/" 
                    className="flex items-center gap-3 rounded-md px-4 py-2 text-sm hover:bg-muted"
                    onClick={toggleSidebar}
                  >
                    <Home className="h-5 w-5" />
                    Home
                  </Link>
                  
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-4 py-2 text-sm",
                        currentPath === item.path
                          ? "bg-muted font-medium"
                          : "hover:bg-muted"
                      )}
                      onClick={toggleSidebar}
                    >
                      {item.icon}
                      {item.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 p-4 md:p-6 bg-background overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
