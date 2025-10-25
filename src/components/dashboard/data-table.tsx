"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatTimestamp, exportToCsv } from "@/lib/utils";
import type { SensorData } from "@/lib/types";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Download, Trash2 } from "lucide-react";

type SensorDataTableProps = {
  data: (SensorData & {id: string})[];
  handleClearData: () => void;
};

const ITEMS_PER_PAGE = 10;

export function SensorDataTable({ data, handleClearData }: SensorDataTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const handleExport = () => {
    const filename = `sensor_data_${formatTimestamp(new Date())}.csv`;
    const sortedData = [...data].sort((a,b) => b.timestamp - a.timestamp);
    exportToCsv(sortedData, filename);
  };

  const paginatedData = data.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
                <CardTitle>Sensor Data Log</CardTitle>
                <CardDescription>
                A complete log of all sensor readings. Most recent first.
                </CardDescription>
            </div>
            <div className="flex gap-2">
                <Button onClick={handleExport} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Clear Data
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete all
                            sensor data from your Firestore database.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearData}>
                            Continue
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Datetime (UTC)</TableHead>
                <TableHead className="text-right">Temp (°C)</TableHead>
                <TableHead className="text-right">Humidity (%)</TableHead>
                <TableHead className="text-right">Soil Moisture (%)</TableHead>
                <TableHead className="text-right">Soil Moisture (Raw)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((d) => (
                <TableRow key={d.id}>
                  <TableCell>{new Date(d.datetime).toLocaleString('en-GB', { timeZone: 'UTC' })}</TableCell>
                  <TableCell className="text-right">{d.temperature.toFixed(1)}</TableCell>
                  <TableCell className="text-right">{d.humidity.toFixed(1)}</TableCell>
                  <TableCell className="text-right">{d.soil_moisture_percent}</TableCell>
                  <TableCell className="text-right">{d.soil_moisture_raw}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
