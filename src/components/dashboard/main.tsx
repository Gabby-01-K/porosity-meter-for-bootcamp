"use client";

import type { FirebaseApp } from "firebase/app";
import type { Database } from "firebase/database";
import React, { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  initializeApp,
  getDatabase,
  ref,
  onValue,
  off,
  remove,
  update,
  deleteApp,
} from "@/lib/firebase";
import type { SensorData, SensorLog } from "@/lib/types";
import { StatCards } from "./stat-cards";
import { SensorCharts } from "./sensor-charts";
import { SensorDataTable } from "./data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plug, X, TestTube2, RefreshCw } from "lucide-react";
import { Badge } from "../ui/badge";

const FIREBASE_DB_URL = "https://sensorsight-bc-default-rtdb.europe-west1.firebasedatabase.app";
const FIREBASE_APP_NAME = "sensorsight";

export function Dashboard() {
  const [app, setApp] = useState<FirebaseApp | null>(null);
  const [db, setDb] = useState<Database | null>(null);
  const [data, setData] = useState<SensorData[]>([]);
  const [latestReading, setLatestReading] = useState<SensorData | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<"Disconnected" | "Connecting" | "Connected" | "Error">("Disconnected");
  const { toast } = useToast();

  const handleDisconnect = useCallback(() => {
    if (db) {
      off(ref(db, "sensor_logs"));
    }
    if (app) {
      deleteApp(app).then(() => {
        setApp(null);
        setDb(null);
        setData([]);
        setLatestReading(null);
        setConnectionStatus("Disconnected");
        toast({
          title: "Disconnected",
          description: "Successfully disconnected from Firebase.",
        });
      });
    }
  }, [app, db, toast]);

  const handleConnect = useCallback(async () => {
    setConnectionStatus("Connecting");
    if (app) {
      await deleteApp(app);
    }

    try {
      const firebaseConfig = { databaseURL: FIREBASE_DB_URL };
      const newApp = initializeApp(firebaseConfig, FIREBASE_APP_NAME);
      const newDb = getDatabase(newApp);

      setApp(newApp);
      setDb(newDb);

      const sensorLogsRef = ref(newDb, "sensor_logs");
      onValue(sensorLogsRef, (snapshot) => {
        const logs: SensorLog = snapshot.val();
        if (logs) {
          const dataArray: SensorData[] = Object.values(logs).sort(
            (a, b) => b.timestamp - a.timestamp
          );
          setData(dataArray);
          setLatestReading(dataArray[0] || null);
        } else {
          setData([]);
          setLatestReading(null);
        }
        setConnectionStatus("Connected");
      }, (error) => {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Connection Failed",
          description: "Could not connect to the database. Check the database URL and rules.",
        });
        setConnectionStatus("Error");
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Initialization Failed",
        description: "Could not initialize Firebase.",
      });
      setConnectionStatus("Error");
    }
  }, [app, toast]);

  const handleClearData = useCallback(async () => {
    if (!db) return;
    try {
      await remove(ref(db, "sensor_logs"));
      toast({
        title: "Success",
        description: "All sensor data has been cleared.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not clear data.",
      });
    }
  }, [db, toast]);

  const handleGenerateData = useCallback(async () => {
    if (!db) return;
    try {
      toast({ title: "Generating Data", description: "Please wait..." });
      const mockData: SensorLog = {};
      const now = Date.now();
      for (let i = 0; i < 50; i++) {
        const newTimestamp = now - i * 300000; // 5 min intervals
        const timestampSec = Math.floor(newTimestamp / 1000);
        mockData[timestampSec] = {
          timestamp: timestampSec,
          datetime: new Date(newTimestamp).toISOString(),
          temperature: parseFloat((20 + Math.random() * 5).toFixed(1)),
          humidity: parseFloat((55 + Math.random() * 10).toFixed(1)),
          soil_moisture_percent: Math.floor(40 + Math.random() * 15),
          soil_moisture_raw: Math.floor(2300 + Math.random() * 400),
        };
      }
      await update(ref(db, "sensor_logs"), mockData);
      toast({
        title: "Success",
        description: "Generated and added 50 mock data points.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate mock data.",
      });
    }
  }, [db, toast]);

  useEffect(() => {
    handleConnect();
    return () => {
      if (app) {
        deleteApp(app);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getStatusBadge = () => {
    switch (connectionStatus) {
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
  const isConnected = connectionStatus === 'Connected';

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Firebase Connection</CardTitle>
              <CardDescription>
                Live connection to the SensorSight Firebase database.
              </CardDescription>
            </div>
            {getStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-2">
            {!isConnected ? (
              <Button onClick={handleConnect} disabled={connectionStatus === "Connecting"}>
                <Plug className="mr-2 h-4 w-4" />
                {connectionStatus === "Connecting" ? "Connecting..." : "Connect"}
              </Button>
            ) : (
              <>
                <Button onClick={handleDisconnect} variant="outline">
                  <X className="mr-2 h-4 w-4" />
                  Disconnect
                </Button>
                <Button onClick={handleConnect} variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Reconnect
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

      {connectionStatus === "Connecting" && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      )}

      {connectionStatus === "Connected" && data.length === 0 && (
         <Card>
            <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No data yet. Waiting for sensor readings...</p>
                <p className="text-sm text-muted-foreground mt-2">You can also generate mock data using the button in the connection panel.</p>
            </CardContent>
         </Card>
      )}

      {connectionStatus === "Connected" && data.length > 0 && (
        <>
          <StatCards latestReading={latestReading} />
          <SensorCharts data={data} />
          <SensorDataTable data={data} handleClearData={handleClearData} />
        </>
      )}
    </div>
  );
}
