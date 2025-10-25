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
        label: "Temp (°C)",
        color: "hsl(var(--chart-1))",
    },
    humidity: {
        label: "Humidity (%)",
        color: "hsl(var(--chart-2))",
    },
    soil_moisture_percent: {
        label: "Soil Moisture (%)",
        color: "hsl(var(--chart-3))",
    }
};

export function SensorCharts({ data }: SensorChartsProps) {
  const chartData = data
    .slice(0, 100)
    .reverse()
    .map(d => ({
        ...d,
        time: new Date(d.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sensor Readings</CardTitle>
        <CardDescription>Last {chartData.length} readings</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-80 w-full">
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid vertical={false} />
              <XAxis 
                dataKey="time" 
                tickLine={false} 
                axisLine={false} 
                tickMargin={8}
              />
              <YAxis
                yAxisId="left"
                stroke="hsl(var(--chart-1))"
                domain={['dataMin - 2', 'dataMax + 2']}
                tickFormatter={(value) => `${value}°C`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="hsl(var(--chart-2))"
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<ChartTooltipContent />} />
              <Legend />
              <Line
                yAxisId="left"
                dataKey="temperature"
                type="monotone"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={false}
                name="Temperature"
              />
              <Line
                yAxisId="right"
                dataKey="humidity"
                type="monotone"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={false}
                name="Humidity"
              />
              <Line
                yAxisId="right"
                dataKey="soil_moisture_percent"
                type="monotone"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                dot={false}
                name="Soil Moisture"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
