
export type PaymentMethod = "stripe" | "razorpay" | "cod";

export interface PaymentDetails {
  method: PaymentMethod;
  status: "pending" | "completed" | "failed";
  amount: number;
  currency: string;
  orderId?: string;
  transactionId?: string;
}
