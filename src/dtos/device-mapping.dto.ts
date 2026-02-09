
import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DeviceMappingDto {
  @ApiProperty({ example: 'v1', description: 'Unique identifier for the vehicle' })
  @IsString()
  vehicleId: string;

  @ApiProperty({ example: 'm1', description: 'Unique identifier for the meter connected to the vehicle' })
  @IsString()
  meterId: string;
}
