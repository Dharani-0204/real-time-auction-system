
import { Bid } from "@/types";
import { getAuction, updateAuctionStatus } from "./auctionService";

export const placeBid = async (
  auctionId: string,
  bidderId: string,
  bidderName: string,
  bidAmount: number
): Promise<Bid> => {
  // In a real app, this would be an API call
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Get the auction
  const auction = await getAuction(auctionId);
  if (!auction) {
    throw new Error("Auction not found");
  }
  
  // Validate auction status
  if (auction.status !== "active") {
    throw new Error("This auction is not active");
  }
  
  // Validate bid amount
  const minimumBid = auction.currentBid ? auction.currentBid + 10 : auction.startingBid;
  if (bidAmount < minimumBid) {
    throw new Error(`Bid must be at least ${minimumBid}`);
  }
  
  // Create the new bid
  const newBid: Bid = {
    id: `bid-${Math.random().toString(36).substring(2, 11)}`,
    auctionId,
    bidderId,
    bidderName,
    bidAmount,
    timestamp: new Date().toISOString(),
  };
  
  // Update the auction with the new bid
  auction.bids.push(newBid);
  auction.currentBid = bidAmount;
  auction.currentBidderId = bidderId;
  auction.currentBidderName = bidderName;
  
  return newBid;
};

export const getBidsByAuction = async (auctionId: string): Promise<Bid[]> => {
  // In a real app, this would be an API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const auction = await getAuction(auctionId);
  if (!auction) {
    throw new Error("Auction not found");
  }
  
  return auction.bids;
};

export const getBidsByUser = async (userId: string): Promise<Bid[]> => {
  // In a real app, this would be an API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Get all auctions and filter bids by user
  const allBids: Bid[] = [];
  
  // This is inefficient but works for our mock service
  // In a real app, you would have a dedicated API endpoint for this
  const auctions = await import("./auctionService").then(module => module.getAllAuctions());
  
  auctions.forEach(auction => {
    const userBids = auction.bids.filter(bid => bid.bidderId === userId);
    allBids.push(...userBids);
  });
  
  return allBids;
};
