
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionModule } from './ingestion/ingestion.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { MeterReading } from './entities/meter-reading.entity';
import { VehicleReading } from './entities/vehicle-reading.entity';
import { VehicleStatus } from './entities/vehicle-status.entity';
import { MeterStatus } from './entities/meter-status.entity';
import { DeviceMapping } from './entities/device-mapping.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [MeterReading, VehicleReading, VehicleStatus, MeterStatus, DeviceMapping],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    IngestionModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
