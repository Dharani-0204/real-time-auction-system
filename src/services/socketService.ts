
// This is a mock socket service since we don't have a real backend
// In a real app, you would use socket.io-client to connect to your backend

import { Auction, Bid } from "@/types";

// Define the events that can be emitted/listened to
export type SocketEvent = 
  | "connect"
  | "disconnect"
  | "auction:joined"
  | "auction:left"
  | "bid:placed" 
  | "auction:updated"
  | "auction:ended";

type EventCallback = (data: any) => void;

class SocketService {
  private listeners: Map<SocketEvent, EventCallback[]>;
  private connected: boolean;
  
  constructor() {
    this.listeners = new Map();
    this.connected = false;
  }
  
  // Connect to the socket server
  connect(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.connected = true;
        this.emit("connect", {});
        resolve();
      }, 500);
    });
  }
  
  // Disconnect from the socket server
  disconnect(): void {
    this.connected = false;
    this.emit("disconnect", {});
  }
  
  // Join an auction room
  joinAuction(auctionId: string): void {
    if (!this.connected) {
      throw new Error("Socket not connected");
    }
    
    setTimeout(() => {
      this.emit("auction:joined", { auctionId });
    }, 200);
  }
  
  // Leave an auction room
  leaveAuction(auctionId: string): void {
    if (!this.connected) {
      throw new Error("Socket not connected");
    }
    
    setTimeout(() => {
      this.emit("auction:left", { auctionId });
    }, 200);
  }
  
  // Simulate receiving a new bid
  simulateNewBid(bid: Bid): void {
    if (!this.connected) {
      throw new Error("Socket not connected");
    }
    
    this.emit("bid:placed", { bid });
  }
  
  // Simulate auction update
  simulateAuctionUpdate(auction: Auction): void {
    if (!this.connected) {
      throw new Error("Socket not connected");
    }
    
    this.emit("auction:updated", { auction });
  }
  
  // Simulate auction ended
  simulateAuctionEnded(auction: Auction): void {
    if (!this.connected) {
      throw new Error("Socket not connected");
    }
    
    this.emit("auction:ended", { auction });
  }
  
  // Listen for events
  on(event: SocketEvent, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    
    this.listeners.get(event)?.push(callback);
  }
  
  // Remove event listener
  off(event: SocketEvent, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      return;
    }
    
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index !== -1) {
        callbacks.splice(index, 1);
      }
    }
  }
  
  // Emit an event
  private emit(event: SocketEvent, data: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
  
  // Check if socket is connected
  isConnected(): boolean {
    return this.connected;
  }
}

// Export a singleton instance
export const socketService = new SocketService();
