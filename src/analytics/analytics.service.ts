
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { DeviceMapping } from '../entities/device-mapping.entity';
import { VehicleStatus } from '../entities/vehicle-status.entity';
import { MeterStatus } from '../entities/meter-status.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(MeterReading)
    private readonly meterReadingRepo: Repository<MeterReading>,
    @InjectRepository(VehicleReading)
    private readonly vehicleReadingRepo: Repository<VehicleReading>,
    @InjectRepository(DeviceMapping)
    private readonly deviceMappingRepo: Repository<DeviceMapping>,
    @InjectRepository(VehicleStatus)
    private readonly vehicleStatusRepo: Repository<VehicleStatus>,
    @InjectRepository(MeterStatus)
    private readonly meterStatusRepo: Repository<MeterStatus>,
  ) {}

  async getAllVehicles(): Promise<VehicleStatus[]> {
    return this.vehicleStatusRepo.find({ order: { lastUpdated: 'DESC' } });
  }

  async getAllMeters(): Promise<MeterStatus[]> {
    return this.meterStatusRepo.find({ order: { lastUpdated: 'DESC' } });
  }

  async getPerformance(vehicleId: string): Promise<any> {
    const now = new Date();
    const startWindow = new Date(now.getTime() - 24 * 60 * 60 * 1000); // 24 hours ago

    // 1. Get associated meter
    const mapping = await this.deviceMappingRepo.findOne({ where: { vehicleId } });
    if (!mapping) {
      throw new NotFoundException(`No meter mapping found for vehicle ${vehicleId}`);
    }

    // 2. Fetch Vehicle Stats (DC)
    // We need Min and Max Kwh to calculate total delivered, and Avg Temp.
    // Using aggregation query for efficiency.
    const vehicleStats = await this.vehicleReadingRepo
      .createQueryBuilder('v')
      .select('MIN(v.kwhDeliveredDc)', 'minDc')
      .addSelect('MAX(v.kwhDeliveredDc)', 'maxDc')
      .addSelect('AVG(v.batteryTemp)', 'avgTemp')
      .where('v.vehicleId = :vehicleId', { vehicleId })
      .andWhere('v.timestamp >= :startWindow', { startWindow })
      .getRawOne();

    // 3. Fetch Meter Stats (AC)
    const meterStats = await this.meterReadingRepo
      .createQueryBuilder('m')
      .select('MIN(m.kwhConsumedAc)', 'minAc')
      .addSelect('MAX(m.kwhConsumedAc)', 'maxAc')
      .where('m.meterId = :meterId', { meterId: mapping.meterId })
      .andWhere('m.timestamp >= :startWindow', { startWindow })
      .getRawOne();

    const totalDc = (vehicleStats.maxDc || 0) - (vehicleStats.minDc || 0);
    const totalAc = (meterStats.maxAc || 0) - (meterStats.minAc || 0);
    const avgTemp = parseFloat(vehicleStats.avgTemp || 0);

    const efficiency = totalAc > 0 ? totalDc / totalAc : 0;

    return {
      vehicleId,
      period: '24h',
      totalEnergyConsumedAc: totalAc,
      totalEnergyDeliveredDc: totalDc,
      efficiencyRatio: efficiency,
      averageBatteryTemperature: avgTemp,
    };
  }
}
