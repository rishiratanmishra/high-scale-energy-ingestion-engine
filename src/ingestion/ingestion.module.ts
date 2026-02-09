
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { MeterStatus } from '../entities/meter-status.entity';
import { VehicleStatus } from '../entities/vehicle-status.entity';
import { DeviceMapping } from '../entities/device-mapping.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterReading,
      VehicleReading,
      MeterStatus,
      VehicleStatus,
      DeviceMapping,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
