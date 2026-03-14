
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Auction } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { placeBid } from "@/services/biddingService";

interface BidFormProps {
  auction: Auction;
  onBidPlaced: () => void;
}

const BidForm: React.FC<BidFormProps> = ({ auction, onBidPlaced }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [bidAmount, setBidAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const minBidAmount = auction.currentBid 
    ? auction.currentBid + 10 // Minimum increment of ₹10
    : auction.startingBid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "You must be signed in to place a bid",
        variant: "destructive",
      });
      return;
    }

    if (user.role !== "bidder") {
      toast({
        title: "Invalid role",
        description: "Only bidders can place bids",
        variant: "destructive",
      });
      return;
    }

    const bidAmountNum = parseFloat(bidAmount);
    if (isNaN(bidAmountNum) || bidAmountNum < minBidAmount) {
      toast({
        title: "Invalid bid amount",
        description: `Your bid must be at least ${formatCurrency(minBidAmount)}`,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // In a real app, this would be an API call
      await placeBid(auction.id, user.id, user.name, bidAmountNum);

      toast({
        title: "Bid placed",
        description: `Your bid of ${formatCurrency(bidAmountNum)} has been placed successfully.`,
      });
      
      setBidAmount("");
      onBidPlaced();
    } catch (error) {
      toast({
        title: "Failed to place bid",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Place Your Bid</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-2">
                Current price: <span className="text-base font-semibold text-auction-primary">
                  {auction.currentBid ? formatCurrency(auction.currentBid) : formatCurrency(auction.startingBid)}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Minimum bid: <span className="font-medium">{formatCurrency(minBidAmount)}</span>
              </div>
            </div>
            
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                ₹
              </span>
              <Input
                className="pl-8"
                placeholder={minBidAmount.toString()}
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                required
                type="number"
                step="10"
                min={minBidAmount}
              />
            </div>
            
            <Button
              type="submit"
              disabled={isSubmitting || auction.status !== "active"}
              className="w-full bg-auction-primary hover:bg-auction-primary/90"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Placing Bid
                </div>
              ) : (
                "Place Bid"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default BidForm;
