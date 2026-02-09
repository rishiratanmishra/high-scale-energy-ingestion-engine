
import { IsString, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MeterStreamDto {
  @ApiProperty({ example: 'm1', description: 'Unique identifier for the smart meter' })
  @IsString()
  meterId: string;

  @ApiProperty({ example: 105.5, description: 'Total AC energy consumed (kWh)' })
  @IsNumber()
  kwhConsumedAc: number;

  @ApiProperty({ example: 220, description: 'Voltage reading (V)' })
  @IsNumber()
  voltage: number;

  @ApiProperty({ example: '2023-10-27T10:00:00Z', description: 'Timestamp of the reading (ISO 8601)' })
  @IsDateString()
  timestamp: string;
}
