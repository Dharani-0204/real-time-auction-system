
import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { getAuction, declareAuctionWinner } from "@/services/auctionService";
import { socketService } from "@/services/socketService";
import { Auction } from "@/types";
import { formatCurrency } from "@/lib/utils";
import AuctionCountdown from "@/components/auction/AuctionCountdown";
import BidHistory from "@/components/auction/BidHistory";
import BidForm from "@/components/auction/BidForm";
import PaymentForm from "@/components/auction/PaymentForm";
import ShippingForm from "@/components/auction/ShippingForm";
import { ArrowLeft, User, Calendar, DollarSign } from "lucide-react";

const AuctionDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  
  const [auction, setAuction] = useState<Auction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showShippingForm, setShowShippingForm] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [shippingCompleted, setShippingCompleted] = useState(false);

  const fetchAuction = useCallback(async () => {
    if (!id) return;
    
    try {
      const fetchedAuction = await getAuction(id);
      if (fetchedAuction) {
        setAuction(fetchedAuction);
      } else {
        toast({
          title: "Auction not found",
          description: "The auction you're looking for doesn't exist",
          variant: "destructive",
        });
        navigate("/auctions");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load auction details",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [id, navigate, toast]);

  useEffect(() => {
    fetchAuction();
  }, [fetchAuction]);

  // Socket connection for real-time updates
  useEffect(() => {
    if (!id) return;
    
    const connectToSocketAndJoinAuction = async () => {
      try {
        await socketService.connect();
        socketService.joinAuction(id);
        
        // Listen for bid updates
        socketService.on("bid:placed", (data) => {
          if (data.bid.auctionId === id) {
            fetchAuction();
          }
        });
        
        // Listen for auction updates
        socketService.on("auction:updated", (data) => {
          if (data.auction.id === id) {
            setAuction(data.auction);
          }
        });
        
        // Listen for auction end
        socketService.on("auction:ended", (data) => {
          if (data.auction.id === id) {
            setAuction(data.auction);
            toast({
              title: "Auction Ended",
              description: `The auction for ${data.auction.title} has ended`,
            });
          }
        });
      } catch (error) {
        console.error("Socket connection error:", error);
      }
    };
    
    connectToSocketAndJoinAuction();
    
    return () => {
      if (socketService.isConnected()) {
        socketService.leaveAuction(id);
      }
    };
  }, [id, fetchAuction, toast]);

  const handleCountdownFinished = async () => {
    if (!auction) return;
    
    try {
      const updatedAuction = await declareAuctionWinner(auction.id);
      if (updatedAuction) {
        setAuction(updatedAuction);
        
        toast({
          title: "Auction Ended",
          description: updatedAuction.winnerId
            ? `Winner: ${updatedAuction.winnerName}`
            : "No bids were placed on this auction",
        });
        
        // Emit auction ended event for other users
        socketService.simulateAuctionEnded(updatedAuction);
      }
    } catch (error) {
      console.error("Error ending auction:", error);
    }
  };

  const handleBidPlaced = () => {
    fetchAuction();
  };

  const handlePaymentComplete = () => {
    setPaymentCompleted(true);
    setShowPaymentForm(false);
    setShowShippingForm(true);
    
    toast({
      title: "Payment Successful",
      description: "Your payment has been processed successfully",
    });
  };

  const handleShippingComplete = () => {
    setShippingCompleted(true);
    setShowShippingForm(false);
    
    toast({
      title: "Shipping Information Saved",
      description: "Your item will be shipped to the provided address",
    });
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="container mx-auto py-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-muted rounded mb-4"></div>
            <div className="h-4 w-full bg-muted rounded mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="h-80 bg-muted rounded"></div>
              <div className="h-80 col-span-2 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!auction) {
    return (
      <MainLayout>
        <div className="container mx-auto py-8">
          <p>Auction not found</p>
        </div>
      </MainLayout>
    );
  }

  const isWinner = auction.winnerId === user?.id;
  const isSeller = auction.sellerId === user?.id;

  return (
    <MainLayout>
      <div className="container mx-auto py-6">
        <div className="mb-6">
          <Button
            variant="ghost"
            className="gap-2"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <div className="rounded-lg overflow-hidden border mb-4">
              <img
                src={auction.imageUrl || "https://placehold.co/400x300?text=Auction+Item"}
                alt={auction.title}
                className="w-full h-auto object-cover aspect-square"
              />
            </div>
            
            <div className="mb-4">
              <AuctionCountdown
                endTime={auction.endTime}
                startTime={auction.startTime}
                status={auction.status}
                onCountdownFinished={handleCountdownFinished}
              />
            </div>
            
            {/* Seller info */}
            <div className="rounded-lg border p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Seller</div>
                <div className="font-medium">{auction.sellerName}</div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Auction Details */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">{auction.title}</h1>
              
              <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {auction.status === "upcoming"
                    ? `Starts on ${new Date(auction.startTime).toLocaleDateString()}`
                    : auction.status === "active"
                    ? `Ends on ${new Date(auction.endTime).toLocaleDateString()}`
                    : `Ended on ${new Date(auction.endTime).toLocaleDateString()}`}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  Starting bid: {formatCurrency(auction.startingBid)}
                </div>
              </div>
              
              {/* Current/Final Bid Display */}
              {auction.currentBid && (
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground">
                    {auction.status === "ended" ? "Final Price" : "Current Bid"}
                  </div>
                  <div className="text-3xl font-bold text-auction-primary">
                    {formatCurrency(auction.currentBid)}
                  </div>
                  {auction.currentBidderName && auction.status === "active" && (
                    <div className="text-sm mt-1">
                      by <span className="font-medium">{auction.currentBidderName}</span>
                    </div>
                  )}
                </div>
              )}
              
              {/* Winner Display */}
              {auction.status === "ended" && auction.winnerId && (
                <div className="p-4 border border-auction-accent/20 bg-auction-accent/10 rounded-md mb-6">
                  <div className="font-medium text-auction-accent">
                    Winner: {auction.winnerName}
                  </div>
                  {isWinner && (
                    <div className="text-sm mt-1">
                      Congratulations! You've won this auction.
                    </div>
                  )}
                  {isSeller && (
                    <div className="text-sm mt-1">
                      Your item sold to {auction.winnerName}.
                    </div>
                  )}
                </div>
              )}
              
              {/* Item Description */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Description</h2>
                <div className="text-muted-foreground">
                  {auction.description || "No description provided."}
                </div>
              </div>
              
              {/* Bid Form or Winner Actions */}
              {auction.status === "active" && user?.role === "bidder" && (
                <BidForm auction={auction} onBidPlaced={handleBidPlaced} />
              )}
              
              {/* Winner Actions */}
              {auction.status === "ended" && isWinner && !paymentCompleted && !showPaymentForm && (
                <div className="mb-6">
                  <Button
                    className="w-full bg-auction-primary hover:bg-auction-primary/90"
                    onClick={() => setShowPaymentForm(true)}
                  >
                    Complete Payment
                  </Button>
                </div>
              )}
              
              {showPaymentForm && (
                <PaymentForm
                  auction={auction}
                  onComplete={handlePaymentComplete}
                />
              )}
              
              {paymentCompleted && showShippingForm && (
                <ShippingForm
                  auction={auction}
                  onComplete={handleShippingComplete}
                />
              )}
              
              {paymentCompleted && shippingCompleted && (
                <div className="p-4 border border-auction-accent/20 bg-auction-accent/10 rounded-md mb-6">
                  <h3 className="font-medium text-auction-accent mb-1">
                    Order Completed
                  </h3>
                  <p className="text-sm">
                    Your payment has been processed and shipping information saved.
                    You will receive an email with tracking details once your item ships.
                  </p>
                </div>
              )}
              
              {/* Login/Register CTA for non-authenticated users */}
              {!isAuthenticated && auction.status === "active" && (
                <div className="mb-6 p-4 border rounded-md bg-muted">
                  <p className="mb-4 text-center">
                    Sign in or create an account to place bids on this auction.
                  </p>
                  <div className="flex gap-4">
                    <Button
                      className="flex-1"
                      variant="outline"
                      onClick={() => navigate("/login")}
                    >
                      Sign In
                    </Button>
                    <Button
                      className="flex-1 bg-auction-primary hover:bg-auction-primary/90"
                      onClick={() => navigate("/register")}
                    >
                      Register
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Bid History */}
              <div className="mt-8">
                <BidHistory
                  bids={auction.bids}
                  auctionEnded={auction.status === "ended"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AuctionDetailsPage;
