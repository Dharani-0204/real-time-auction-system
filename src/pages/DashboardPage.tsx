
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getAuctionsBySeller, getAuctionsByStatus } from "@/services/auctionService";
import { getBidsByUser } from "@/services/biddingService";
import { Auction, Bid } from "@/types";
import { formatCurrency } from "@/lib/utils";
import AuctionCard from "@/components/auction/AuctionCard";
import { Package, Gavel, Users, DollarSign, Clock } from "lucide-react";

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [sellerAuctions, setSellerAuctions] = useState<Auction[]>([]);
  const [userBids, setUserBids] = useState<Bid[]>([]);
  const [activeAuctions, setActiveAuctions] = useState<Auction[]>([]);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        
        if (user?.role === "seller") {
          const auctions = await getAuctionsBySeller(user.id);
          setSellerAuctions(auctions);
        } else if (user?.role === "bidder") {
          const [bids, auctions] = await Promise.all([
            getBidsByUser(user.id),
            getAuctionsByStatus("active"),
          ]);
          setUserBids(bids);
          setActiveAuctions(auctions);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const getWonAuctions = () => {
    return sellerAuctions.filter(
      (auction) => auction.status === "ended" && auction.winnerId
    );
  };

  const getActiveAuctions = () => {
    return sellerAuctions.filter((auction) => auction.status === "active");
  };

  const getTotalRevenue = () => {
    return getWonAuctions().reduce(
      (total, auction) => total + (auction.finalBidAmount || 0),
      0
    );
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {user?.name}!
        </h1>
        <p className="text-muted-foreground">
          {user?.role === "seller"
            ? "Manage your auctions and track bidder activity"
            : "Discover active auctions and track your bids"}
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 rounded-lg border border-border bg-card animate-pulse"
            />
          ))}
        </div>
      ) : user?.role === "seller" ? (
        <>
          {/* Seller Dashboard */}
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Active Auctions</CardTitle>
                <CardDescription>Currently running auctions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold">
                    {getActiveAuctions().length}
                  </div>
                  <Package className="h-8 w-8 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Completed Sales</CardTitle>
                <CardDescription>Auctions with winning bids</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold">
                    {getWonAuctions().length}
                  </div>
                  <Gavel className="h-8 w-8 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Total Revenue</CardTitle>
                <CardDescription>From completed auctions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-auction-primary">
                    {formatCurrency(getTotalRevenue())}
                  </div>
                  <DollarSign className="h-8 w-8 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">Your Auctions</h2>
            <Button asChild>
              <Link to="/create-auction">Create Auction</Link>
            </Button>
          </div>
          
          {sellerAuctions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sellerAuctions.slice(0, 3).map((auction) => (
                <AuctionCard key={auction.id} auction={auction} />
              ))}
            </div>
          ) : (
            <Card className="bg-muted/50">
              <CardContent className="py-8 text-center">
                <Package className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
                <p className="text-muted-foreground mb-4">You haven't created any auctions yet</p>
                <Button asChild>
                  <Link to="/create-auction">Create Your First Auction</Link>
                </Button>
              </CardContent>
            </Card>
          )}
          
          {sellerAuctions.length > 3 && (
            <div className="mt-6 text-center">
              <Button variant="outline" asChild>
                <Link to="/dashboard/my-auctions">View All Auctions</Link>
              </Button>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Bidder Dashboard */}
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Active Bids</CardTitle>
                <CardDescription>Auctions you've bid on</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold">
                    {userBids.length}
                  </div>
                  <Gavel className="h-8 w-8 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Live Auctions</CardTitle>
                <CardDescription>Currently active auctions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold">
                    {activeAuctions.length}
                  </div>
                  <Clock className="h-8 w-8 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Highest Bid</CardTitle>
                <CardDescription>Your highest active bid</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-auction-primary">
                    {userBids.length > 0
                      ? formatCurrency(
                          Math.max(...userBids.map((bid) => bid.bidAmount))
                        )
                      : "₹0"}
                  </div>
                  <DollarSign className="h-8 w-8 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mb-6">
            <h2 className="text-xl font-bold">Active Auctions</h2>
          </div>
          
          {activeAuctions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeAuctions.slice(0, 3).map((auction) => (
                <AuctionCard key={auction.id} auction={auction} />
              ))}
            </div>
          ) : (
            <Card className="bg-muted/50">
              <CardContent className="py-8 text-center">
                <Clock className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
                <p className="text-muted-foreground mb-4">There are no active auctions at the moment</p>
                <Button asChild>
                  <Link to="/auctions">Browse All Auctions</Link>
                </Button>
              </CardContent>
            </Card>
          )}
          
          {activeAuctions.length > 3 && (
            <div className="mt-6 text-center">
              <Button variant="outline" asChild>
                <Link to="/auctions">View All Auctions</Link>
              </Button>
            </div>
          )}
        </>
      )}
    </DashboardLayout>
  );
};

export default DashboardPage;
