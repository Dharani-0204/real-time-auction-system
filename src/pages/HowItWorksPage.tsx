
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HowItWorksPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">How AuctionPulse Works</h1>
          
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Step 1 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-auction-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-auction-primary font-bold text-xl">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3">Register & Choose Role</h3>
                <p className="text-muted-foreground">
                  Sign up for an account and select whether you want to be a seller (list items) or a bidder (buy items).
                </p>
              </div>
              
              {/* Step 2 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-auction-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-auction-primary font-bold text-xl">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3">Create or Bid</h3>
                <p className="text-muted-foreground">
                  Sellers can create auctions with details and images. Bidders can browse active auctions and place bids.
                </p>
              </div>
              
              {/* Step 3 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-auction-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-auction-primary font-bold text-xl">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3">Win & Complete</h3>
                <p className="text-muted-foreground">
                  When an auction ends, the highest bidder wins. They then complete payment and provide shipping details.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-16">
            {/* For Sellers */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-auction-primary/10 rounded-full flex items-center justify-center text-auction-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
                For Sellers
              </h2>
              
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center border-b pb-8">
                  <div className="text-center md:text-right">
                    <div className="font-semibold mb-1">Step 1</div>
                    <div className="text-lg font-bold">Create an Auction</div>
                  </div>
                  <div>
                    <p className="mb-4">
                      After registering as a seller, you can create a new auction by clicking "Create Auction" in your dashboard.
                      Fill out the form with:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>Item title and detailed description</li>
                      <li>High-quality images of your item</li>
                      <li>Starting bid amount</li>
                      <li>Auction start and end dates/times</li>
                    </ul>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center border-b pb-8">
                  <div className="text-center md:text-right">
                    <div className="font-semibold mb-1">Step 2</div>
                    <div className="text-lg font-bold">Monitor Activity</div>
                  </div>
                  <div>
                    <p className="mb-4">
                      Once your auction is live, you can track all bidding activity in real-time:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>View all placed bids with timestamps</li>
                      <li>See current highest bid and bidder</li>
                      <li>Monitor time remaining with automatic countdown</li>
                      <li>Receive notifications about new bids</li>
                    </ul>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center">
                  <div className="text-center md:text-right">
                    <div className="font-semibold mb-1">Step 3</div>
                    <div className="text-lg font-bold">Auction Completion</div>
                  </div>
                  <div>
                    <p className="mb-4">
                      When the auction ends, the system automatically:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>Declares the highest bidder as winner</li>
                      <li>Notifies both you and the winner</li>
                      <li>Collects payment information from the winner</li>
                      <li>Provides you with shipping details once completed</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
            
            {/* For Bidders */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-auction-primary/10 rounded-full flex items-center justify-center text-auction-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                </span>
                For Bidders
              </h2>
              
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center border-b pb-8">
                  <div className="text-center md:text-right">
                    <div className="font-semibold mb-1">Step 1</div>
                    <div className="text-lg font-bold">Browse Auctions</div>
                  </div>
                  <div>
                    <p className="mb-4">
                      After registering as a bidder, you can browse through all available auctions:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>Filter auctions by status (active, upcoming, ended)</li>
                      <li>Search for specific items or categories</li>
                      <li>View detailed information about each item</li>
                      <li>See current bid amounts and time remaining</li>
                    </ul>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center border-b pb-8">
                  <div className="text-center md:text-right">
                    <div className="font-semibold mb-1">Step 2</div>
                    <div className="text-lg font-bold">Place Bids</div>
                  </div>
                  <div>
                    <p className="mb-4">
                      When you find an item you're interested in:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>Enter your bid amount (must be higher than current highest bid)</li>
                      <li>Confirm your bid with a single click</li>
                      <li>Receive instant confirmation that your bid was accepted</li>
                      <li>Get notified if someone outbids you</li>
                    </ul>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center">
                  <div className="text-center md:text-right">
                    <div className="font-semibold mb-1">Step 3</div>
                    <div className="text-lg font-bold">Win & Complete</div>
                  </div>
                  <div>
                    <p className="mb-4">
                      If you're the highest bidder when an auction ends:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>You'll be notified that you've won the auction</li>
                      <li>Complete your payment securely through our platform</li>
                      <li>Provide your shipping information</li>
                      <li>Receive your item and leave feedback on the transaction</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-6">Ready to Get Started?</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="bg-auction-primary hover:bg-auction-primary/90"
              >
                <Link to="/register">Create an Account</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/auctions">Browse Auctions</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default HowItWorksPage;
