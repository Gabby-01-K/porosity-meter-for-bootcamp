"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import type { SensorData } from "@/lib/types";
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

type SensorChartsProps = {
  data: SensorData[];
};

const chartConfig: ChartConfig = {
    temperature: {
        label: "Temperature (°C)",
        color: "hsl(var(--chart-1))",
    },
    humidity: {
        label: "Humidity (%)",
        color: "hsl(var(--chart-2))",
    },
    soil_moisture_percent: {
        label: "Soil Moisture (%)",
        color: "hsl(var(--chart-1))",
    }
};

export function SensorCharts({ data }: SensorChartsProps) {
  const chartData = data
    .slice(0, 100)
    .reverse()
    .map(d => ({
        ...d,
        time: new Date(d.datetime).toLocaleTimeString(),
    }));

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Temperature & Humidity</CardTitle>
          <CardDescription>Last {chartData.length} readings</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis yAxisId="left" stroke="hsl(var(--chart-1))" />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line yAxisId="left" dataKey="temperature" type="monotone" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} name="Temperature" />
                <Line yAxisId="right" dataKey="humidity" type="monotone" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} name="Humidity" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Soil Moisture</CardTitle>
          <CardDescription>Last {chartData.length} readings</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
             <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis />
                <Tooltip content={<ChartTooltipContent hideIndicator />} />
                <Line dataKey="soil_moisture_percent" type="monotone" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} name="Soil Moisture" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
