
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { getBidsByUser } from "@/services/biddingService";
import { getAuction } from "@/services/auctionService";
import { Auction, Bid } from "@/types";
import { formatCurrency, getAuctionTimeLeft } from "@/lib/utils";
import { DollarSign, Clock } from "lucide-react";

interface BidWithAuction {
  bid: Bid;
  auction: Auction;
}

const MyBidsPage: React.FC = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [userBids, setUserBids] = useState<BidWithAuction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBids = async () => {
      if (!user) return;
      
      try {
        setIsLoading(true);
        const bids = await getBidsByUser(user.id);
        
        // Fetch auction details for each bid
        const bidsWithAuctions = await Promise.all(
          bids.map(async (bid) => {
            const auction = await getAuction(bid.auctionId);
            return {
              bid,
              auction: auction!
            };
          })
        );
        
        // Sort by timestamp (newest first)
        bidsWithAuctions.sort((a, b) => 
          new Date(b.bid.timestamp).getTime() - new Date(a.bid.timestamp).getTime()
        );
        
        setUserBids(bidsWithAuctions);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load your bids",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchBids();
  }, [user, toast]);

  const getHighestBidByAuction = (auctionId: string): boolean => {
    const auction = userBids.find(item => item.auction.id === auctionId)?.auction;
    if (!auction) return false;
    
    return auction.currentBidderId === user?.id;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-auction-accent/10 text-auction-accent border-auction-accent/20">Active</Badge>;
      case "ended":
        return <Badge className="bg-auction-danger/10 text-auction-danger border-auction-danger/20">Ended</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getWinStatus = (auction: Auction): React.ReactNode => {
    if (auction.status !== "ended") return null;
    
    if (auction.winnerId === user?.id) {
      return <Badge className="bg-auction-accent/10 text-auction-accent border-auction-accent/20">Won</Badge>;
    } else {
      return <Badge variant="outline" className="opacity-70">Lost</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">My Bids</h1>
        <p className="text-muted-foreground">
          Track your bidding activity across all auctions
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-2">
                <div className="h-6 w-3/4 bg-muted rounded mb-2"></div>
                <div className="h-4 w-1/2 bg-muted rounded"></div>
              </CardHeader>
              <CardContent>
                <div className="h-16 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : userBids.length > 0 ? (
        <div className="space-y-4">
          {userBids.map(({ bid, auction }) => (
            <Card key={bid.id} className="transition-all hover:border-auction-primary/20">
              <CardHeader className="pb-2 flex flex-row items-start justify-between">
                <div>
                  <CardTitle>
                    <Link 
                      to={`/auction/${auction.id}`}
                      className="hover:text-auction-primary transition-colors"
                    >
                      {auction.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>
                    Bid placed on {new Date(bid.timestamp).toLocaleDateString()} at {new Date(bid.timestamp).toLocaleTimeString()}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {getStatusBadge(auction.status)}
                  {getWinStatus(auction)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground">Your Bid</div>
                      <div className="font-medium">{formatCurrency(bid.bidAmount)}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground">Current Bid</div>
                      <div className="font-medium">
                        {formatCurrency(auction.currentBid || auction.startingBid)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground">Status</div>
                      <div className="font-medium">
                        {auction.status === "active" ? (
                          <>Ends in {getAuctionTimeLeft(auction.endTime)}</>
                        ) : auction.status === "ended" ? (
                          <>Ended</>
                        ) : (
                          <>Upcoming</>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {getHighestBidByAuction(auction.id) && auction.status === "active" ? (
                      <Badge className="bg-auction-primary/10 text-auction-primary border-auction-primary/20">
                        Highest Bidder
                      </Badge>
                    ) : auction.status === "active" ? (
                      <Badge variant="outline">Outbid</Badge>
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <h3 className="text-xl font-semibold mb-2">No Bids Yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              You haven't placed any bids yet. Start exploring auctions and place your first bid!
            </p>
            <Link
              to="/auctions"
              className="inline-flex items-center gap-2 text-auction-primary hover:underline"
            >
              Browse Active Auctions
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
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default MyBidsPage;
