
export type UserRole = "seller" | "bidder";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderId: string;
  bidderName: string;
  bidAmount: number;
  timestamp: string;
}

export type AuctionStatus = "upcoming" | "active" | "ended";

export interface Auction {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  sellerId: string;
  sellerName: string;
  startingBid: number;
  startTime: string;
  endTime: string;
  status: AuctionStatus;
  currentBid?: number;
  currentBidderId?: string;
  currentBidderName?: string;
  bids: Bid[];
  winnerId?: string;
  winnerName?: string;
  finalBidAmount?: number;
}

export interface Payment {
  id: string;
  auctionId: string;
  bidderId: string;
  amount: number;
  status: "pending" | "completed" | "failed";
  paymentMethod: string;
  cardLastFour?: string;
  timestamp: string;
}

export interface ShippingInfo {
  id: string;
  auctionId: string;
  bidderId: string;
  fullName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  phone: string;
}
