
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { getAuctionsBySeller } from "@/services/auctionService";
import { Auction } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Plus, Clock, DollarSign, Users, Package } from "lucide-react";

const MyAuctionsPage: React.FC = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAuctions = async () => {
      if (!user) return;
      
      try {
        setIsLoading(true);
        const sellerAuctions = await getAuctionsBySeller(user.id);
        
        // Sort by creation date (newest first)
        sellerAuctions.sort((a, b) => 
          new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
        );
        
        setAuctions(sellerAuctions);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load your auctions",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAuctions();
  }, [user, toast]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-auction-accent/10 text-auction-accent border-auction-accent/20">Active</Badge>;
      case "ended":
        return <Badge className="bg-auction-danger/10 text-auction-danger border-auction-danger/20">Ended</Badge>;
      case "upcoming":
        return <Badge className="bg-auction-warning/10 text-auction-warning border-auction-warning/20">Upcoming</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getBidCountText = (auction: Auction) => {
    const count = auction.bids.length;
    if (count === 0) return "No bids";
    if (count === 1) return "1 bid";
    return `${count} bids`;
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Auctions</h1>
          <p className="text-muted-foreground">
            Manage and monitor all your created auctions
          </p>
        </div>
        
        <Button asChild>
          <Link to="/create-auction">
            <Plus className="h-4 w-4 mr-2" />
            New Auction
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-lg border border-border bg-card animate-pulse" />
          ))}
        </div>
      ) : auctions.length > 0 ? (
        <div className="space-y-4">
          {auctions.map((auction) => (
            <Link 
              to={`/auction/${auction.id}`}
              key={auction.id}
              className="block"
            >
              <Card className="transition-all hover:border-auction-primary/20 hover:shadow-sm">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-0">
                    <div className="h-40 md:h-full">
                      <img
                        src={auction.imageUrl || "https://placehold.co/400x300?text=No+Image"}
                        alt={auction.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-semibold">{auction.title}</h3>
                        <div>{getStatusBadge(auction.status)}</div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="text-sm text-muted-foreground">Status</div>
                            <div className="font-medium">
                              {auction.status === "upcoming"
                                ? `Starts ${new Date(auction.startTime).toLocaleDateString()}`
                                : auction.status === "active"
                                ? `Ends ${new Date(auction.endTime).toLocaleDateString()}`
                                : `Ended ${new Date(auction.endTime).toLocaleDateString()}`}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="text-sm text-muted-foreground">
                              {auction.status === "ended" ? "Final Bid" : "Current Bid"}
                            </div>
                            <div className="font-medium">
                              {auction.currentBid 
                                ? formatCurrency(auction.currentBid)
                                : formatCurrency(auction.startingBid)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="text-sm text-muted-foreground">Activity</div>
                            <div className="font-medium">{getBidCountText(auction)}</div>
                          </div>
                        </div>
                      </div>
                      
                      {auction.status === "ended" && auction.winnerId && (
                        <div className="text-sm text-auction-accent">
                          Winner: {auction.winnerName}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <Package className="h-16 w-16 mx-auto text-muted-foreground opacity-50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Auctions Yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              You haven't created any auctions yet. Start selling your items by creating your first auction.
            </p>
            <Button asChild>
              <Link to="/create-auction">
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Auction
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default MyAuctionsPage;
