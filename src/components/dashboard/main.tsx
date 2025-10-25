'use client';

import type { FirebaseApp } from 'firebase/app';
import type { Database } from 'firebase/database';
import React, { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  initializeApp,
  getDatabase,
  ref,
  onValue,
  off,
  remove,
  update,
  deleteApp,
} from '@/lib/firebase';
import type { SensorData, SensorLog } from '@/lib/types';
import { StatCards } from './stat-cards';
import { SensorCharts } from './sensor-charts';
import { SensorDataTable } from './data-table';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plug, X, TestTube2, RefreshCw } from 'lucide-react';
import { Badge } from '../ui/badge';
import {
  useFirebase,
  useFirestore,
  useMemoFirebase,
  useCollection,
} from '@/firebase';
import {
  collection,
  query,
  orderBy,
  limit,
  writeBatch,
  getDocs,
} from 'firebase/firestore';
import {
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';

export function Dashboard() {
  const { firestore } = useFirebase();
  const { toast } = useToast();

  const sensorLogsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(
            collection(firestore, 'sensor_logs'),
            orderBy('timestamp', 'desc')
          )
        : null,
    [firestore]
  );

  const {
    data: sensorData,
    isLoading,
    error,
  } = useCollection<SensorData>(sensorLogsQuery);

  const latestReading = sensorData && sensorData.length > 0 ? sensorData[0] : null;

  const handleClearData = useCallback(async () => {
    if (!firestore) return;
    try {
      toast({ title: 'Clearing Data', description: 'Please wait...' });
      const logsCollection = collection(firestore, 'sensor_logs');
      const logSnapshot = await getDocs(logsCollection);
      const batch = writeBatch(firestore);
      logSnapshot.docs.forEach((doc) => {
        batch.delete(doc.ref);
      });
      await batch.commit();
      toast({
        title: 'Success',
        description: 'All sensor data has been cleared.',
      });
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Error Clearing Data',
        description: e.message || 'Could not clear data.',
      });
    }
  }, [firestore, toast]);

  const handleGenerateData = useCallback(async () => {
    if (!firestore) return;
    try {
      toast({ title: 'Generating Data', description: 'Please wait...' });
      const logsCollection = collection(firestore, 'sensor_logs');
      const now = Date.now();
      for (let i = 0; i < 50; i++) {
        const newTimestamp = now - i * 300000; // 5 min intervals
        const newDate = new Date(newTimestamp);
        const mockData: Omit<SensorData, 'id'> = {
          timestamp: Math.floor(newTimestamp / 1000),
          datetime: newDate.toISOString(),
          temperature: parseFloat((20 + Math.random() * 5).toFixed(1)),
          humidity: parseFloat((55 + Math.random() * 10).toFixed(1)),
          soil_moisture_percent: Math.floor(40 + Math.random() * 15),
          soil_moisture_raw: Math.floor(2300 + Math.random() * 400),
        };
        // We are using the non-blocking version here
        addDocumentNonBlocking(logsCollection, mockData);
      }

      toast({
        title: 'Success',
        description: 'Generated and added 50 mock data points.',
      });
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: e.message || 'Could not generate mock data.',
      });
    }
  }, [firestore, toast]);

  const connectionStatus = isLoading
    ? 'Connecting'
    : error
    ? 'Error'
    : 'Connected';

  const getStatusBadge = () => {
    switch (connectionStatus) {
      case 'Connected':
        return (
          <Badge variant="default" className="bg-green-600 hover:bg-green-700">
            Connected
          </Badge>
        );
      case 'Connecting':
        return <Badge variant="secondary">Connecting...</Badge>;
      case 'Error':
        return <Badge variant="destructive">Error</Badge>;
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
                Live connection to the SensorSight Firestore database.
              </CardDescription>
            </div>
            {getStatusBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={handleGenerateData} variant="secondary">
              <TestTube2 className="mr-2 h-4 w-4" />
              Generate Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      )}

      {connectionStatus === 'Connected' && (!sensorData || sensorData.length === 0) && (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">
              No data yet. Waiting for sensor readings...
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              You can also generate mock data using the button in the connection
              panel.
            </p>
          </CardContent>
        </Card>
      )}
      
       {error && (
         <Card>
            <CardContent className="p-6 text-center">
                <p className="text-destructive">Error loading data.</p>
                <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
            </CardContent>
         </Card>
      )}

      {isConnected && sensorData && sensorData.length > 0 && (
        <>
          <StatCards latestReading={latestReading} />
          <SensorCharts data={sensorData} />
          <SensorDataTable data={sensorData} handleClearData={handleClearData} />
        </>
      )}
    </div>
  );
}
