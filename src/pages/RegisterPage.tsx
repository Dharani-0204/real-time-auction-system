
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import AuthForm from "@/components/auth/AuthForm";

const RegisterPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4 bg-gradient-to-br from-auction-primary/10 to-auction-secondary/5">
        <AuthForm formType="register" />
      </div>
    </MainLayout>
  );
};

export default RegisterPage;
