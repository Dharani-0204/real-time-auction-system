
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import AuctionForm from "@/components/auction/AuctionForm";

const CreateAuctionPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-8">Create New Auction</h1>
        <AuctionForm />
      </div>
    </MainLayout>
  );
};

export default CreateAuctionPage;
