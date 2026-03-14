
import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface AuctionCountdownProps {
  endTime: string;
  startTime: string;
  status: string;
  onCountdownFinished?: () => void;
}

const AuctionCountdown: React.FC<AuctionCountdownProps> = ({ 
  endTime, 
  startTime, 
  status, 
  onCountdownFinished 
}) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  const [isActive, setIsActive] = useState(status === "active");
  const [isUpcoming, setIsUpcoming] = useState(status === "upcoming");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const targetTime = new Date(isActive ? endTime : startTime).getTime();
      const difference = targetTime - now;
      
      if (difference <= 0) {
        // If countdown has finished
        if (isActive && onCountdownFinished) {
          onCountdownFinished();
        } else if (isUpcoming) {
          // If auction was upcoming and now should be active
          setIsActive(true);
          setIsUpcoming(false);
        }
        
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        };
      }
      
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000)
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());
    
    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    
    return () => clearInterval(timer);
  }, [endTime, startTime, isActive, isUpcoming, onCountdownFinished]);

  // Format the number with leading zero if needed
  const formatNumber = (num: number) => {
    return num < 10 ? `0${num}` : num;
  };

  if (status === "ended") {
    return (
      <Card className="bg-auction-danger/10 border-auction-danger/20">
        <CardContent className="py-4 text-center">
          <div className="text-auction-danger font-semibold">Auction Ended</div>
          <div className="text-sm text-muted-foreground mt-1">
            Ended on {new Date(endTime).toLocaleDateString()} at{" "}
            {new Date(endTime).toLocaleTimeString()}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isUpcoming) {
    return (
      <Card className="bg-auction-warning/10 border-auction-warning/20">
        <CardContent className="py-4">
          <div className="text-center text-auction-warning font-semibold mb-2">
            Auction Starts In
          </div>
          <div className="grid grid-cols-4 gap-2 text-center auction-countdown">
            <div>
              <div className="text-2xl font-bold text-auction-dark">
                {formatNumber(timeLeft.days)}
              </div>
              <div className="text-xs text-muted-foreground">Days</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-auction-dark">
                {formatNumber(timeLeft.hours)}
              </div>
              <div className="text-xs text-muted-foreground">Hours</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-auction-dark">
                {formatNumber(timeLeft.minutes)}
              </div>
              <div className="text-xs text-muted-foreground">Minutes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-auction-dark">
                {formatNumber(timeLeft.seconds)}
              </div>
              <div className="text-xs text-muted-foreground">Seconds</div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-auction-accent/10 border-auction-accent/20">
      <CardContent className="py-4">
        <div className="text-center text-auction-accent font-semibold mb-2">
          Time Remaining
        </div>
        <div className="grid grid-cols-4 gap-2 text-center auction-countdown">
          <div>
            <div className="text-2xl font-bold text-auction-dark">
              {formatNumber(timeLeft.days)}
            </div>
            <div className="text-xs text-muted-foreground">Days</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-auction-dark">
              {formatNumber(timeLeft.hours)}
            </div>
            <div className="text-xs text-muted-foreground">Hours</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-auction-dark">
              {formatNumber(timeLeft.minutes)}
            </div>
            <div className="text-xs text-muted-foreground">Minutes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-auction-dark animate-pulse-subtle">
              {formatNumber(timeLeft.seconds)}
            </div>
            <div className="text-xs text-muted-foreground">Seconds</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AuctionCountdown;
