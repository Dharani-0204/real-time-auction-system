
import React from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign } from "lucide-react";
import { Auction } from "@/types";
import { useNavigate } from "react-router-dom";
import { formatCurrency } from "@/lib/utils";

interface AuctionCardProps {
  auction: Auction;
}

const AuctionCard: React.FC<AuctionCardProps> = ({ auction }) => {
  const navigate = useNavigate();

  const getStatusDetails = (status: string) => {
    switch (status) {
      case "upcoming":
        return {
          color: "bg-auction-warning/10 text-auction-warning border-auction-warning/20",
          text: "Upcoming",
        };
      case "active":
        return {
          color: "bg-auction-accent/10 text-auction-accent border-auction-accent/20",
          text: "Active",
        };
      case "ended":
        return {
          color: "bg-auction-danger/10 text-auction-danger border-auction-danger/20",
          text: "Ended",
        };
      default:
        return {
          color: "bg-gray-100 text-gray-700",
          text: status,
        };
    }
  };

  const statusDetails = getStatusDetails(auction.status);

  return (
    <Card 
      className={`overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-1 ${
        auction.status === "ended" && auction.winnerId ? "auction-card-winner" : "auction-card-gradient"
      }`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={auction.imageUrl || "https://placehold.co/400x300?text=Auction+Item"}
          alt={auction.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <Badge 
          className={`absolute top-3 right-3 ${statusDetails.color}`}
          variant="outline"
        >
          {statusDetails.text}
        </Badge>
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="line-clamp-1">{auction.title}</CardTitle>
      </CardHeader>
      
      <CardContent className="pb-3">
        <div className="grid gap-2">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {auction.status === "upcoming" ? (
              <span>Starts on {new Date(auction.startTime).toLocaleDateString()}</span>
            ) : auction.status === "active" ? (
              <span>Ends on {new Date(auction.endTime).toLocaleDateString()}</span>
            ) : (
              <span>Ended on {new Date(auction.endTime).toLocaleDateString()}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-sm font-semibold">
            <DollarSign className="h-4 w-4" />
            {auction.status === "ended" && auction.finalBidAmount ? (
              <span>Sold for {formatCurrency(auction.finalBidAmount)}</span>
            ) : auction.currentBid ? (
              <span>Current bid: {formatCurrency(auction.currentBid)}</span>
            ) : (
              <span>Starting bid: {formatCurrency(auction.startingBid)}</span>
            )}
          </div>

          {auction.status === "ended" && auction.winnerName && (
            <div className="mt-1 text-sm text-muted-foreground">
              Winner: <span className="font-medium text-auction-accent">{auction.winnerName}</span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full" 
          variant={auction.status === "ended" ? "outline" : "default"}
          onClick={() => navigate(`/auction/${auction.id}`)}
        >
          {auction.status === "ended" ? "View Details" : "View Auction"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AuctionCard;
