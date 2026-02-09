
import { IsString, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VehicleStreamDto {
  @ApiProperty({ example: 'v1', description: 'Unique identifier for the vehicle' })
  @IsString()
  vehicleId: string;

  @ApiProperty({ example: 82, description: 'State of Charge (%)' })
  @IsNumber()
  soc: number;

  @ApiProperty({ example: 100.2, description: 'Total DC energy delivered (kWh)' })
  @IsNumber()
  kwhDeliveredDc: number;

  @ApiProperty({ example: 35, description: 'Battery Temperature (°C)' })
  @IsNumber()
  batteryTemp: number;

  @ApiProperty({ example: '2023-10-27T10:00:00Z', description: 'Timestamp of the reading (ISO 8601)' })
  @IsDateString()
  timestamp: string;
}
