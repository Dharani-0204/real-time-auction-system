
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import AuctionCard from "@/components/auction/AuctionCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { getAllAuctions } from "@/services/auctionService";
import { Auction, AuctionStatus } from "@/types";
import { debounce } from "@/lib/utils";
import { Search } from "lucide-react";

const AuctionsPage: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get("status") || "all";
  
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [filteredAuctions, setFilteredAuctions] = useState<Auction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        setIsLoading(true);
        const allAuctions = await getAllAuctions();
        setAuctions(allAuctions);
        setFilteredAuctions(allAuctions);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load auctions",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAuctions();
  }, [toast]);

  useEffect(() => {
    filterAuctions();
  }, [statusFilter, searchQuery, auctions]);

  const filterAuctions = () => {
    let filtered = [...auctions];
    
    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter(auction => auction.status === statusFilter);
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(auction => 
        auction.title.toLowerCase().includes(query) ||
        auction.description.toLowerCase().includes(query) ||
        auction.sellerName.toLowerCase().includes(query)
      );
    }
    
    setFilteredAuctions(filtered);
  };

  const handleStatusChange = (value: string) => {
    setSearchParams({ status: value });
  };

  const handleSearchChange = debounce((value: string) => {
    setSearchQuery(value);
  }, 300);

  return (
    <MainLayout>
      <div className="container mx-auto py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Auctions</h1>
            <p className="text-muted-foreground">
              Browse and bid on a variety of unique items
            </p>
          </div>
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search auctions..."
              className="pl-8"
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
        </div>
        
        <Tabs defaultValue={statusFilter} onValueChange={handleStatusChange}>
          <TabsList className="mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="ended">Ended</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            <AuctionGrid
              auctions={filteredAuctions}
              isLoading={isLoading}
            />
          </TabsContent>
          
          <TabsContent value="active" className="mt-0">
            <AuctionGrid
              auctions={filteredAuctions}
              isLoading={isLoading}
            />
          </TabsContent>
          
          <TabsContent value="upcoming" className="mt-0">
            <AuctionGrid
              auctions={filteredAuctions}
              isLoading={isLoading}
            />
          </TabsContent>
          
          <TabsContent value="ended" className="mt-0">
            <AuctionGrid
              auctions={filteredAuctions}
              isLoading={isLoading}
            />
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

interface AuctionGridProps {
  auctions: Auction[];
  isLoading: boolean;
}

const AuctionGrid: React.FC<AuctionGridProps> = ({ auctions, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-[380px] rounded-lg border border-border bg-card animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (auctions.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-xl font-semibold mb-4">No auctions found</h3>
        <p className="text-muted-foreground mb-6">
          There are no auctions matching your filters at this time.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {auctions.map((auction) => (
        <AuctionCard key={auction.id} auction={auction} />
      ))}
    </div>
  );
};

export default AuctionsPage;
