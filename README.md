
# High-Scale Energy Ingestion Engine

## Overview
This project is an ingestion engine built to handle telemetry data from 10,000+ Smart Meters and EV fleets. The core challenge was to process two independent streams of data (AC from meters and DC from vehicles) arriving every minute, correlate them, and generate real-time efficiency analytics to detect power loss or faults.

## Architecture

### Tech Stack
-   **Framework**: NestJS (TypeScript)
-   **Database**: PostgreSQL 15 (via Docker)
-   **ORM**: TypeORM
-   **Documentation**: Swagger


### Design Decisions

#### 1. Polymorphic Ingestion
Since the hardware devices send different data structures, I created dedicated endpoints (`/ingest/meter` and `/ingest/vehicle`) with specific DTOs. This ensures strict validation before any data hits the database.

#### 2. Hot vs. Cold Storage Strategy
To meet the requirement of handling 14.4 million records daily while providing instant status updates, I separated the storage logic:
*   **Operational Store (Hot)**: Tables `vehicle_status` and `meter_status` use an **UPSERT** mechanism. This guarantees O(1) access time for the dashboard to get the latest SoC or voltage without scanning history.
*   **Historical Store (Cold)**: Tables `vehicle_reading` and `meter_reading` use an **Append-Only** strategy. This creates an immutable audit trail for long-term reporting.

#### 3. Data Correlation
The AC and DC streams are independent. To correlate them, I implemented a `DeviceMapping` entity that links a `vehicleId` to a `meterId`. This allows the analytics engine to join the streams dynamically. I also exposed an API to manage these mappings programmatically.

#### 4. Performance Optimization
*   **Write Throughput**: Postgres comfortably handles the calculated ~166 writes/second load.
*   **Read Optimization**: The efficiency query is optimized using composite indexes on `(vehicleId, timestamp)`. This prevents full table scans and ensures the database only reads the relevant 24-hour window (approx. 1,440 rows) even when the table grows to billions of records.

## API Documentation

The complete API reference is available via the interactive **Swagger UI**.
-   **URL**: `http://localhost:3000/api`

### Key Endpoints
*   `POST /ingest/meter`: Receives AC telemetry.
*   `POST /ingest/vehicle`: Receives DC telemetry.
*   `GET /v1/analytics/performance/:vehicleId`: Returns charging efficiency and energy stats for the last 24 hours.
*   `POST /ingest/mapping`: Links a vehicle to a meter.
*   `GET /v1/analytics/vehicles`: (Discovery) Lists all active vehicles.

## Setup & Running

**Prerequisites**: Docker & Node.js

1.  **Start the Database**
    ```bash
    docker-compose up -d
    ```

2.  **Configure Environment**
    Create a `.env` file in the root and use the following variables:
    ```env
    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=postgres
    DB_PASSWORD=password
    DB_NAME=energy_ingestion
    ```

3.  **Install & Run**
    ```
    npm install
    npm run start:dev
    ```

4.  **Test**
    Open `http://localhost:3000/api` to use the Swagger interface.

## Delivery Notes for Reviewer

*   Scale is handled via efficient indexing and split storage patterns.
*   Code is modular: `Ingestion` and `Analytics` are separate modules.
*   Environment variables are handled via `@nestjs/config`.