
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { MeterStatus } from '../entities/meter-status.entity';
import { VehicleStatus } from '../entities/vehicle-status.entity';
import { MeterStreamDto } from '../dtos/meter-stream.dto';
import { VehicleStreamDto } from '../dtos/vehicle-stream.dto';
import { DeviceMappingDto } from '../dtos/device-mapping.dto';
import { DeviceMapping } from '../entities/device-mapping.entity';

@Injectable()
export class IngestionService {
  private readonly logger = new Logger(IngestionService.name);

  constructor(
    @InjectRepository(MeterReading)
    private readonly meterReadingRepo: Repository<MeterReading>,
    @InjectRepository(VehicleReading)
    private readonly vehicleReadingRepo: Repository<VehicleReading>,
    @InjectRepository(MeterStatus)
    private readonly meterStatusRepo: Repository<MeterStatus>,
    @InjectRepository(VehicleStatus)
    private readonly vehicleStatusRepo: Repository<VehicleStatus>,
    @InjectRepository(DeviceMapping)
    private readonly deviceMappingRepo: Repository<DeviceMapping>,
  ) {}

  async ingestMeter(dto: MeterStreamDto): Promise<void> {
    const timestamp = new Date(dto.timestamp);

    await this.meterReadingRepo.insert({
      meterId: dto.meterId,
      kwhConsumedAc: dto.kwhConsumedAc,
      voltage: dto.voltage,
      timestamp,
    });

    await this.meterStatusRepo.save({
      meterId: dto.meterId,
      kwhConsumedAc: dto.kwhConsumedAc,
      voltage: dto.voltage,
      lastUpdated: timestamp,
    });
  }

  async ingestVehicle(dto: VehicleStreamDto): Promise<void> {
    const timestamp = new Date(dto.timestamp);
    await this.vehicleReadingRepo.insert({
      vehicleId: dto.vehicleId,
      soc: dto.soc,
      kwhDeliveredDc: dto.kwhDeliveredDc,
      batteryTemp: dto.batteryTemp,
      timestamp,
    });

    await this.vehicleStatusRepo.save({
      vehicleId: dto.vehicleId,
      soc: dto.soc,
      kwhDeliveredDc: dto.kwhDeliveredDc,
      batteryTemp: dto.batteryTemp,
      lastUpdated: timestamp,
    });
  }

  async registerDeviceMapping(dto: DeviceMappingDto): Promise<void> {
    const existingMapping = await this.deviceMappingRepo.findOne({
      where: [{ vehicleId: dto.vehicleId }, { meterId: dto.meterId }],
    });

    if (existingMapping) {
      await this.deviceMappingRepo.delete({ vehicleId: dto.vehicleId });
      await this.deviceMappingRepo.delete({ meterId: dto.meterId });
    }
    
    const mapping = this.deviceMappingRepo.create(dto);
    await this.deviceMappingRepo.save(mapping);
  }
}
