
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, User, LogOut, Plus, Gavel, Home } from "lucide-react";

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold text-auction-primary">
              Auction<span className="text-auction-dark">Pulse</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-muted-foreground hover:text-auction-primary transition-colors">
              Home
            </Link>
            <Link to="/auctions" className="text-muted-foreground hover:text-auction-primary transition-colors">
              Auctions
            </Link>
            <Link to="/how-it-works" className="text-muted-foreground hover:text-auction-primary transition-colors">
              How It Works
            </Link>
            {isAuthenticated && (
              <Link to="/dashboard" className="text-muted-foreground hover:text-auction-primary transition-colors">
                Dashboard
              </Link>
            )}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => navigate("/login")}
                >
                  Sign In
                </Button>
                <Button 
                  className="bg-auction-primary hover:bg-auction-primary/90"
                  onClick={() => navigate("/register")}
                >
                  Register
                </Button>
              </>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex gap-2">
                    <User className="h-4 w-4" />
                    <span>{user?.name?.split(" ")[0]}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    <Home className="h-4 w-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  
                  {user?.role === "seller" && (
                    <DropdownMenuItem onClick={() => navigate("/create-auction")}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Auction
                    </DropdownMenuItem>
                  )}
                  
                  {user?.role === "bidder" && (
                    <DropdownMenuItem onClick={() => navigate("/my-bids")}>
                      <Gavel className="h-4 w-4 mr-2" />
                      My Bids
                    </DropdownMenuItem>
                  )}
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t p-4">
          <div className="flex flex-col space-y-4">
            <Link
              to="/"
              className="px-3 py-2 rounded-md hover:bg-muted"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link
              to="/auctions"
              className="px-3 py-2 rounded-md hover:bg-muted"
              onClick={toggleMenu}
            >
              Auctions
            </Link>
            <Link
              to="/how-it-works"
              className="px-3 py-2 rounded-md hover:bg-muted"
              onClick={toggleMenu}
            >
              How It Works
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  className="px-3 py-2 rounded-md hover:bg-muted"
                  onClick={toggleMenu}
                >
                  Dashboard
                </Link>
                {user?.role === "seller" && (
                  <Link
                    to="/create-auction"
                    className="px-3 py-2 rounded-md hover:bg-muted"
                    onClick={toggleMenu}
                  >
                    Create Auction
                  </Link>
                )}
                {user?.role === "bidder" && (
                  <Link
                    to="/my-bids"
                    className="px-3 py-2 rounded-md hover:bg-muted"
                    onClick={toggleMenu}
                  >
                    My Bids
                  </Link>
                )}
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    handleLogout();
                    toggleMenu();
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </>
            )}
            {!isAuthenticated && (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    navigate("/login");
                    toggleMenu();
                  }}
                >
                  Sign In
                </Button>
                <Button
                  className="w-full bg-auction-primary hover:bg-auction-primary/90"
                  onClick={() => {
                    navigate("/register");
                    toggleMenu();
                  }}
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
