
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { UserRole } from "@/types";
import { useAuth } from "@/contexts/AuthContext";

interface AuthFormProps {
  formType: "login" | "register";
}

const AuthForm: React.FC<AuthFormProps> = ({ formType }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("bidder");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (formType === "login") {
        // In a real app, you'd call an API for authentication
        await login(email, password);
        toast({
          title: "Login successful",
          description: "Welcome back to AuctionPulse!",
        });
      } else {
        // In a real app, you'd call an API for registration
        await register(name, email, password, role);
        toast({
          title: "Registration successful",
          description: "Your account has been created.",
        });
      }
      
      // Redirect to dashboard based on role
      navigate("/dashboard");
    } catch (error) {
      toast({
        title: formType === "login" ? "Login failed" : "Registration failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-lg border-0">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          {formType === "login" ? "Sign In" : "Create an Account"}
        </CardTitle>
        <CardDescription className="text-center">
          {formType === "login"
            ? "Enter your credentials to access your account"
            : "Enter your information to create an account"}
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {formType === "register" && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {formType === "register" && (
            <div className="space-y-3">
              <Label>I want to</Label>
              <RadioGroup
                defaultValue="bidder"
                value={role}
                onValueChange={(value) => setRole(value as UserRole)}
                className="flex flex-col space-y-3"
              >
                <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-muted">
                  <RadioGroupItem value="bidder" id="bidder" />
                  <Label htmlFor="bidder" className="cursor-pointer flex-1">
                    <div className="font-medium">Bid on items</div>
                    <div className="text-sm text-muted-foreground">
                      Participate in auctions and bid on exciting items
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-muted">
                  <RadioGroupItem value="seller" id="seller" />
                  <Label htmlFor="seller" className="cursor-pointer flex-1">
                    <div className="font-medium">Sell my items</div>
                    <div className="text-sm text-muted-foreground">
                      Create auctions and sell items to the highest bidder
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button
            type="submit"
            className="w-full bg-auction-primary hover:bg-auction-primary/90"
            disabled={isSubmitting}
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
                {formType === "login" ? "Signing In" : "Creating Account"}
              </div>
            ) : (
              <>{formType === "login" ? "Sign In" : "Create Account"}</>
            )}
          </Button>
          <div className="text-center text-sm">
            {formType === "login" ? (
              <>
                Don't have an account?{" "}
                <a href="/register" className="text-auction-primary hover:underline">
                  Sign up
                </a>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <a href="/login" className="text-auction-primary hover:underline">
                  Sign in
                </a>
              </>
            )}
          </div>
        </CardFooter>
      </form>
    </Card>
  );
};

export default AuthForm;
