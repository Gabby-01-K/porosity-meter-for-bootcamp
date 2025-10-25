"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plug, PlugZap, TestTube2, X } from "lucide-react";

type FirebaseConnectProps = {
  firebaseHost: string;
  setFirebaseHost: (host: string) => void;
  handleConnect: () => void;
  handleDisconnect: () => void;
  handleGenerateData: () => void;
  status: "Disconnected" | "Connecting" | "Connected" | "Error";
  isConnected: boolean;
};

export function FirebaseConnect({
  firebaseHost,
  setFirebaseHost,
  handleConnect,
  handleDisconnect,
  handleGenerateData,
  status,
  isConnected,
}: FirebaseConnectProps) {
  const getStatusBadge = () => {
    switch (status) {
      case "Connected":
        return <Badge variant="default" className="bg-green-600 hover:bg-green-700">Connected</Badge>;
      case "Connecting":
        return <Badge variant="secondary">Connecting...</Badge>;
      case "Error":
        return <Badge variant="destructive">Error</Badge>;
      case "Disconnected":
      default:
        return <Badge variant="outline">Disconnected</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Firebase Connection</CardTitle>
                <CardDescription>
                Enter your Firebase Realtime Database Project ID to begin.
                </CardDescription>
            </div>
            {getStatusBadge()}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            id="firebaseHost"
            placeholder="your-project-id"
            value={firebaseHost}
            onChange={(e) => setFirebaseHost(e.target.value.trim())}
            disabled={isConnected}
            aria-label="Firebase Project ID"
          />
          {!isConnected ? (
            <Button onClick={handleConnect} disabled={status === "Connecting"}>
              <Plug className="mr-2 h-4 w-4" />
              {status === "Connecting" ? "Connecting..." : "Connect"}
            </Button>
          ) : (
            <>
              <Button onClick={handleDisconnect} variant="outline">
                <X className="mr-2 h-4 w-4" />
                Disconnect
              </Button>
              <Button onClick={handleGenerateData} variant="secondary">
                <TestTube2 className="mr-2 h-4 w-4" />
                Generate Data
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
