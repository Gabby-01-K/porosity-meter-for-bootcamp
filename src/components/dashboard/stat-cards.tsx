"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { SensorDataWithId } from "@/lib/types";
import { Droplets, Leaf, Thermometer } from "lucide-react";

type StatCardsProps = {
  latestReading: SensorDataWithId | null;
};

const StatCard = ({ icon, title, value, unit, description }: { icon: React.ReactNode, title: string, value: string | number | null, unit: string, description: string }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {value !== null ? (
          <>
            <div className="text-2xl font-bold">
              {value}
              <span className="text-lg font-medium text-muted-foreground">{unit}</span>
            </div>
            <p className="text-xs text-muted-foreground">{description}</p>
          </>
        ) : (
          <>
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </>
        )}
      </CardContent>
    </Card>
  );
};

export function StatCards({ latestReading }: StatCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <StatCard
        title="Temperature"
        value={latestReading ? latestReading.temperature.toFixed(1) : null}
        unit="°C"
        description="Latest temperature reading"
        icon={<Thermometer className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="Humidity"
        value={latestReading ? latestReading.humidity.toFixed(1) : null}
        unit="%"
        description="Latest humidity reading"
        icon={<Droplets className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="Soil Moisture"
        value={latestReading ? latestReading.soil_moisture_percent : null}
        unit="%"
        description="Latest soil moisture reading"
        icon={<Leaf className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
}
