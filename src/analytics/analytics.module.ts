
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { DeviceMapping } from '../entities/device-mapping.entity';
import { VehicleStatus } from '../entities/vehicle-status.entity';
import { MeterStatus } from '../entities/meter-status.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterReading,
      VehicleReading,
      DeviceMapping,
      VehicleStatus,
      MeterStatus,
    ]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
