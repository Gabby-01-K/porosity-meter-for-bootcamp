# **App Name**: SensorSight

## Core Features:

- Firebase Configuration: Allows the user to input Firebase project details and establish a connection with the Realtime Database.
- Real-time Data Fetch: Fetches sensor data from the Firebase Realtime Database using the REST API and automatically updates when new data is available.
- Soil Moisture Visualization: Displays a line chart visualizing soil moisture percentage over time using Chart.js.
- Temperature and Humidity Visualization: Displays a line chart visualizing temperature and humidity over time, using a dual Y-axis. Displays the last 50-100 readings
- Current Value Stat Cards: Shows the latest temperature, humidity, and soil moisture readings in stat cards at the top of the dashboard.
- Data Table Display: Presents all sensor data in a scrollable table with columns for datetime, temperature, humidity, soil_moisture_percent, and soil_moisture_raw, with the most recent readings at the top. Provides pagination for large datasets.
- Data Export to CSV: Allows users to export all sensor data to a CSV file with the filename format: sensor_data_YYYYMMDD_HHMMSS.csv.

## Style Guidelines:

- Primary color: Forest green (#388E3C) for a natural, earthy feel.
- Background color: Light beige (#F5F5DC), creating a calming backdrop.
- Accent color: Sienna brown (#A0522D) for highlights and interactive elements.
- Body and headline font: 'PT Sans' for a modern and clean appearance.
- Card-based layout for different sections to maintain clear visual hierarchy.
- Smooth transitions when updating charts and displaying new data.