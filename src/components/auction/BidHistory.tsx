
import React from "react";
import { Bid } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface BidHistoryProps {
  bids: Bid[];
  auctionEnded: boolean;
  className?: string;
}

const BidHistory: React.FC<BidHistoryProps> = ({ bids, auctionEnded, className = "" }) => {
  // Sort bids in descending order (newest first)
  const sortedBids = [...bids].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <Card className={`shadow-sm ${className}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          {auctionEnded ? "Final Bid History" : "Bid History"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sortedBids.length > 0 ? (
          <div className="space-y-1">
            {sortedBids.map((bid, index) => (
              <div 
                key={bid.id}
                className={`flex justify-between py-3 border-b last:border-0 text-sm ${
                  index === 0 ? "animate-bid-highlight" : ""
                }`}
              >
                <div className="flex gap-2">
                  <span className="font-medium">{bid.bidderName}</span>
                  {index === 0 && !auctionEnded && (
                    <span className="text-auction-accent text-xs bg-auction-accent/10 px-2 py-0.5 rounded-full">
                      Highest
                    </span>
                  )}
                  {index === 0 && auctionEnded && (
                    <span className="text-auction-accent text-xs bg-auction-accent/10 px-2 py-0.5 rounded-full">
                      Winner
                    </span>
                  )}
                </div>
                <div className="flex gap-3">
                  <span className="text-auction-primary font-semibold">
                    {formatCurrency(bid.bidAmount)}
                  </span>
                  <span className="text-muted-foreground">
                    {new Date(bid.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No bids have been placed yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BidHistory;
