export type SensorData = {
    timestamp: number;
    datetime: string;
    temperature: number;
    humidity: number;
    soil_moisture_percent: number;
    soil_moisture_raw: number;
};
  
export type SensorLog = {
    [key: string]: SensorData;
};

// Add the id property to the SensorData type
export type SensorDataWithId = SensorData & { id: string };
