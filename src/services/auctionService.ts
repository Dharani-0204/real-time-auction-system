
import { Auction } from "@/types";

// Mock auctions data
let mockAuctions: Auction[] = [
  {
    id: "1",
    title: "Vintage Rolex Submariner",
    description: "Classic 1985 Rolex Submariner in excellent condition with original box and papers.",
    imageUrl: "https://cdn.pixabay.com/photo/2015/10/01/18/26/watch-967952_1280.jpg",
    sellerId: "1",
    sellerName: "John Seller",
    startingBid: 250000,
    startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
    status: "active",
    currentBid: 275000,
    currentBidderId: "2",
    currentBidderName: "Jane Bidder",
    bids: [
      {
        id: "bid-1",
        auctionId: "1",
        bidderId: "2",
        bidderName: "Jane Bidder",
        bidAmount: 275000,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
      },
      {
        id: "bid-2",
        auctionId: "1",
        bidderId: "3",
        bidderName: "Mike Johnson",
        bidAmount: 260000,
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 24 hours ago
      },
    ],
  },
  {
    id: "2",
    title: "Antique Wooden Writing Desk",
    description: "Beautiful 19th century mahogany writing desk with original brass fittings and leather top.",
    imageUrl: "https://cdn.pixabay.com/photo/2015/09/09/19/56/office-932926_1280.jpg",
    sellerId: "1",
    sellerName: "John Seller",
    startingBid: 45000,
    startTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: "ended",
    currentBid: 78000,
    currentBidderId: "2",
    currentBidderName: "Jane Bidder",
    winnerId: "2",
    winnerName: "Jane Bidder",
    finalBidAmount: 78000,
    bids: [
      {
        id: "bid-3",
        auctionId: "2",
        bidderId: "2",
        bidderName: "Jane Bidder",
        bidAmount: 78000,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      },
      {
        id: "bid-4",
        auctionId: "2",
        bidderId: "3",
        bidderName: "Mike Johnson",
        bidAmount: 65000,
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      },
    ],
  },
  {
    id: "3",
    title: "Handpainted Ceramic Vase Set",
    description: "Set of 3 handpainted ceramic vases from renowned artist Zhang Wei.",
    imageUrl: "https://cdn.pixabay.com/photo/2019/02/16/02/03/porcelain-4000154_1280.jpg",
    sellerId: "3",
    sellerName: "Sarah Craftsman",
    startingBid: 12000,
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    endTime: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(), // 9 days from now
    status: "upcoming",
    bids: [],
  },
  {
    id: "4",
    title: "Signed First Edition Book Collection",
    description: "Collection of 5 signed first edition novels by award-winning authors.",
    imageUrl: "https://cdn.pixabay.com/photo/2016/03/26/22/21/books-1281581_1280.jpg",
    sellerId: "1",
    sellerName: "John Seller",
    startingBid: 35000,
    startTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days from now
    status: "active",
    currentBid: 42000,
    currentBidderId: "3",
    currentBidderName: "Mike Johnson",
    bids: [
      {
        id: "bid-5",
        auctionId: "4",
        bidderId: "3",
        bidderName: "Mike Johnson",
        bidAmount: 42000,
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      },
      {
        id: "bid-6",
        auctionId: "4",
        bidderId: "2",
        bidderName: "Jane Bidder",
        bidAmount: 38000,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      },
    ],
  },
  {
    id: "5",
    title: "Professional Developer Laptop Setup",
    description: "High-performance laptop with dual monitors, mechanical keyboard, and ergonomic mouse. Perfect for developers.",
    imageUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    sellerId: "2",
    sellerName: "Tech Solutions Pro",
    startingBid: 150000,
    startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    endTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(), // 6 days from now
    status: "active",
    currentBid: 165000,
    currentBidderId: "3",
    currentBidderName: "Mike Johnson",
    bids: [
      {
        id: "bid-7",
        auctionId: "5",
        bidderId: "3",
        bidderName: "Mike Johnson",
        bidAmount: 165000,
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
      }
    ],
  },
  {
    id: "6",
    title: "Vintage Circuit Board Collection",
    description: "Rare collection of vintage circuit boards from early computing era. Perfect for collectors and tech enthusiasts.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    sellerId: "2",
    sellerName: "Tech Solutions Pro",
    startingBid: 45000,
    startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
    endTime: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
    status: "upcoming",
    bids: [],
  },
  {
    id: "7",
    title: "Remote Work Programming Setup",
    description: "Complete home office setup including standing desk, premium chair, and all necessary accessories for comfortable coding.",
    imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    sellerId: "3",
    sellerName: "Sarah Craftsman",
    startingBid: 85000,
    startTime: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
    endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: "ended",
    currentBid: 120000,
    currentBidderId: "2",
    currentBidderName: "Jane Bidder",
    winnerId: "2",
    winnerName: "Jane Bidder",
    finalBidAmount: 120000,
    bids: [
      {
        id: "bid-8",
        auctionId: "7",
        bidderId: "2",
        bidderName: "Jane Bidder",
        bidAmount: 120000,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      }
    ],
  },
  {
    id: "8",
    title: "Woman's Tech Productivity Bundle",
    description: "Premium laptop, wireless accessories, and productivity tools perfect for remote work or study.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    sellerId: "1",
    sellerName: "John Seller",
    startingBid: 95000,
    startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    status: "active",
    currentBid: 98000,
    currentBidderId: "3",
    currentBidderName: "Mike Johnson",
    bids: [
      {
        id: "bid-9",
        auctionId: "8",
        bidderId: "3",
        bidderName: "Mike Johnson",
        bidAmount: 98000,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
      }
    ],
  },
  {
    id: "9",
    title: "Digital Nomad Workspace Bundle",
    description: "Portable workstation setup including laptop stand, wireless keyboard, travel monitor, and accessories.",
    imageUrl: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    sellerId: "2",
    sellerName: "Tech Solutions Pro",
    startingBid: 75000,
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    endTime: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(), // 9 days from now
    status: "upcoming",
    bids: [],
  }
];

export const getAllAuctions = async (): Promise<Auction[]> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  return [...mockAuctions];
};

export const getAuction = async (id: string): Promise<Auction | undefined> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  return mockAuctions.find(auction => auction.id === id);
};

export const getAuctionsByStatus = async (status: string): Promise<Auction[]> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  return mockAuctions.filter(auction => auction.status === status);
};

export const getAuctionsBySeller = async (sellerId: string): Promise<Auction[]> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  return mockAuctions.filter(auction => auction.sellerId === sellerId);
};

export const getAuctionsByBidder = async (bidderId: string): Promise<Auction[]> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  return mockAuctions.filter(auction => 
    auction.bids.some(bid => bid.bidderId === bidderId)
  );
};

export const createAuction = async (auctionData: Partial<Auction>): Promise<Auction> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  
  const newAuction: Auction = {
    id: `${mockAuctions.length + 1}`,
    title: auctionData.title || "Untitled Auction",
    description: auctionData.description || "",
    imageUrl: auctionData.imageUrl || "https://placehold.co/400x300?text=No+Image",
    sellerId: auctionData.sellerId || "",
    sellerName: auctionData.sellerName || "",
    startingBid: auctionData.startingBid || 0,
    startTime: auctionData.startTime || new Date().toISOString(),
    endTime: auctionData.endTime || new Date().toISOString(),
    status: determineAuctionStatus(auctionData.startTime || "", auctionData.endTime || ""),
    bids: [],
  };
  
  mockAuctions.push(newAuction);
  return newAuction;
};

export const updateAuctionStatus = async (id: string, status: string): Promise<Auction | undefined> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  
  const auctionIndex = mockAuctions.findIndex(auction => auction.id === id);
  if (auctionIndex === -1) return undefined;
  
  mockAuctions[auctionIndex].status = status as "upcoming" | "active" | "ended";
  return mockAuctions[auctionIndex];
};

export const declareAuctionWinner = async (id: string): Promise<Auction | undefined> => {
  // In a real app, this would be an API call
  await simulateNetworkDelay();
  
  const auctionIndex = mockAuctions.findIndex(auction => auction.id === id);
  if (auctionIndex === -1) return undefined;
  
  const auction = mockAuctions[auctionIndex];
  if (!auction.currentBidderId || !auction.currentBidderName || !auction.currentBid) {
    return auction;
  }
  
  auction.status = "ended";
  auction.winnerId = auction.currentBidderId;
  auction.winnerName = auction.currentBidderName;
  auction.finalBidAmount = auction.currentBid;
  
  return auction;
};

// Helper functions
const simulateNetworkDelay = () => {
  return new Promise<void>(resolve => setTimeout(resolve, 500));
};

const determineAuctionStatus = (startTime: string, endTime: string): "upcoming" | "active" | "ended" => {
  const now = new Date();
  const start = new Date(startTime);
  const end = new Date(endTime);
  
  if (now < start) {
    return "upcoming";
  } else if (now > end) {
    return "ended";
  } else {
    return "active";
  }
};
