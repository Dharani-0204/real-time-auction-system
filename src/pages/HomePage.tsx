
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import AuctionCard from "@/components/auction/AuctionCard";
import MainLayout from "@/components/layout/MainLayout";
import { getAuctionsByStatus } from "@/services/auctionService";
import { Auction } from "@/types";
import { Gavel } from "lucide-react";

const HomePage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [activeAuctions, setActiveAuctions] = useState<Auction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchActiveAuctions = async () => {
      try {
        const auctions = await getAuctionsByStatus("active");
        setActiveAuctions(auctions);
      } catch (error) {
        console.error("Error fetching active auctions:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchActiveAuctions();
  }, []);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-auction-primary/20 to-auction-secondary/10 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Discover and Bid on Unique Items
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join AuctionPulse for real-time bidding on exclusive items. 
            Buy and sell with confidence in our secure auction platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  className="bg-auction-primary hover:bg-auction-primary/90 px-8 py-6 text-lg"
                  asChild
                >
                  <Link to="/auctions">Explore Auctions</Link>
                </Button>
                {user?.role === "seller" && (
                  <Button
                    variant="outline"
                    className="px-8 py-6 text-lg"
                    asChild
                  >
                    <Link to="/create-auction">Create Auction</Link>
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button
                  className="bg-auction-primary hover:bg-auction-primary/90 px-8 py-6 text-lg"
                  asChild
                >
                  <Link to="/register">Get Started</Link>
                </Button>
                <Button
                  variant="outline"
                  className="px-8 py-6 text-lg"
                  asChild
                >
                  <Link to="/login">Sign In</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Active Auctions Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Active Auctions</h2>
            <Link 
              to="/auctions" 
              className="text-auction-primary hover:underline flex items-center gap-1"
            >
              View all
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[380px] rounded-lg border border-border bg-card animate-pulse"
                />
              ))}
            </div>
          ) : activeAuctions.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {activeAuctions.slice(0, 4).map((auction) => (
                <AuctionCard key={auction.id} auction={auction} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <Gavel className="h-16 w-16 mx-auto text-muted-foreground opacity-50 mb-4" />
              <p className="text-muted-foreground">No active auctions found.</p>
            </div>
          )}

          {!isLoading && activeAuctions.length > 0 && (
            <div className="mt-10 text-center">
              <Button
                variant="outline"
                className="px-8"
                asChild
              >
                <Link to="/auctions">Browse All Auctions</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-auction-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-auction-primary"
                >
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Register & Create</h3>
              <p className="text-muted-foreground">
                Sign up as a seller to list your items or as a bidder to participate in auctions
              </p>
            </div>
            
            <div className="bg-card p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-auction-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-auction-primary"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Bid in Real-Time</h3>
              <p className="text-muted-foreground">
                Watch as bids come in and place your own before time runs out
              </p>
            </div>
            
            <div className="bg-card p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-auction-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-auction-primary"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Win & Pay</h3>
              <p className="text-muted-foreground">
                Winners are notified automatically and can complete their purchase securely
              </p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/how-it-works" 
              className="text-auction-primary hover:underline inline-flex items-center gap-1"
            >
              Learn more about our auction process
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Join Now Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl bg-auction-primary/10 rounded-xl p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Bidding?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of bidders and sellers on AuctionPulse today.
            Create an account to start bidding or selling in minutes.
          </p>
          {!isAuthenticated ? (
            <Button
              className="bg-auction-primary hover:bg-auction-primary/90 px-8 py-6 text-lg"
              asChild
            >
              <Link to="/register">Create Account</Link>
            </Button>
          ) : (
            <Button
              className="bg-auction-primary hover:bg-auction-primary/90 px-8 py-6 text-lg"
              asChild
            >
              <Link to="/dashboard">Go to Dashboard</Link>
            </Button>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default HomePage;
