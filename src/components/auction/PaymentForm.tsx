
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Auction } from "@/types";
import { formatCurrency } from "@/lib/utils";
import PaymentOptions from "@/components/payment/PaymentOptions";
import ShippingForm from "./ShippingForm";
import { PaymentMethod } from "@/types/payment";

interface PaymentFormProps {
  auction: Auction;
  onComplete: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ auction, onComplete }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");
  const [shippingCompleted, setShippingCompleted] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<any>(null);

  const handleShippingComplete = (info: any) => {
    setShippingInfo(info);
    setShippingCompleted(true);
  };

  const handlePayment = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "You must be signed in to make a payment",
        variant: "destructive",
      });
      return;
    }

    if (!shippingCompleted) {
      toast({
        title: "Shipping information required",
        description: "Please provide shipping details before proceeding with payment",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const finalAmount = auction.finalBidAmount || auction.currentBid || auction.startingBid;
      
      switch (paymentMethod) {
        case "stripe":
          // Stripe payment logic will be implemented here
          toast({
            title: "Stripe payment initiated",
            description: "Redirecting to Stripe checkout...",
          });
          break;
          
        case "razorpay":
          // Razorpay payment logic will be implemented here
          toast({
            title: "Razorpay payment initiated",
            description: "Opening Razorpay payment window...",
          });
          break;
          
        case "cod":
          // Handle COD order
          toast({
            title: "Order Confirmed",
            description: "Your Cash on Delivery order has been placed successfully.",
          });
          onComplete();
          break;
      }
    } catch (error) {
      toast({
        title: "Payment failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const finalAmount = auction.finalBidAmount || auction.currentBid || auction.startingBid;

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Complete Your Purchase</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!shippingCompleted ? (
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-4">Shipping Information</h3>
            <ShippingForm
              auction={auction}
              onComplete={handleShippingComplete}
            />
          </div>
        ) : (
          <>
            <div className="rounded-md bg-muted p-4">
              <div className="text-sm font-medium">Total Amount</div>
              <div className="text-2xl font-semibold text-auction-primary">
                {formatCurrency(finalAmount)}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Select Payment Method</h3>
              <PaymentOptions
                selectedMethod={paymentMethod}
                onSelect={setPaymentMethod}
              />
            </div>
          </>
        )}
      </CardContent>
      
      {shippingCompleted && (
        <CardFooter>
          <Button
            onClick={handlePayment}
            disabled={isSubmitting}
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
                Processing Payment
              </div>
            ) : (
              `Pay ${formatCurrency(finalAmount)}`
            )}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default PaymentForm;
