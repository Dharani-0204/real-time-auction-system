
import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";

interface PaymentOptionsProps {
  onSelect: (method: "stripe" | "razorpay" | "cod") => void;
  selectedMethod: "stripe" | "razorpay" | "cod";
}

const PaymentOptions: React.FC<PaymentOptionsProps> = ({ onSelect, selectedMethod }) => {
  return (
    <Card>
      <CardContent className="pt-6">
        <RadioGroup
          value={selectedMethod}
          onValueChange={(value: "stripe" | "razorpay" | "cod") => onSelect(value)}
          className="space-y-4"
        >
          <div className="flex items-center space-x-2 rounded-md border p-4 cursor-pointer hover:bg-muted">
            <RadioGroupItem value="stripe" id="stripe" />
            <Label htmlFor="stripe" className="cursor-pointer flex-1">
              <div className="font-medium">Credit/Debit Card (Stripe)</div>
              <div className="text-sm text-muted-foreground">
                Pay securely with Stripe payment gateway
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-2 rounded-md border p-4 cursor-pointer hover:bg-muted">
            <RadioGroupItem value="razorpay" id="razorpay" />
            <Label htmlFor="razorpay" className="cursor-pointer flex-1">
              <div className="font-medium">Razorpay</div>
              <div className="text-sm text-muted-foreground">
                UPI, Netbanking, and more payment options
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-2 rounded-md border p-4 cursor-pointer hover:bg-muted">
            <RadioGroupItem value="cod" id="cod" />
            <Label htmlFor="cod" className="cursor-pointer flex-1">
              <div className="font-medium">Cash on Delivery</div>
              <div className="text-sm text-muted-foreground">
                Pay when you receive the item
              </div>
            </Label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
};

export default PaymentOptions;
