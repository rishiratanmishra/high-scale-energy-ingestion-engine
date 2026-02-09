
import { Controller, Post, Body, ValidationPipe, UsePipes } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IngestionService } from './ingestion.service';
import { MeterStreamDto } from '../dtos/meter-stream.dto';
import { VehicleStreamDto } from '../dtos/vehicle-stream.dto';
import { DeviceMappingDto } from '../dtos/device-mapping.dto';

@ApiTags('Ingestion')
@Controller('ingest')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('meter')
  @ApiOperation({ summary: 'Ingest AC Meter Reading' })
  @ApiResponse({ status: 201, description: 'Reading successfully recorded.' })
  @UsePipes(new ValidationPipe({ transform: true }))
  ingestMeter(@Body() dto: MeterStreamDto) {
    return this.ingestionService.ingestMeter(dto);
  }

  @Post('vehicle')
  @ApiOperation({ summary: 'Ingest DC Vehicle Reading' })
  @ApiResponse({ status: 201, description: 'Reading successfully recorded.' })
  @UsePipes(new ValidationPipe({ transform: true }))
  ingestVehicle(@Body() dto: VehicleStreamDto) {
    return this.ingestionService.ingestVehicle(dto);
  }

  @Post('mapping')
  @ApiOperation({ summary: 'Link a Vehicle to a Meter' })
  @ApiResponse({ status: 201, description: 'Device mapping created/updated.' })
  @UsePipes(new ValidationPipe({ transform: true }))
  registerDeviceMapping(@Body() dto: DeviceMappingDto) {
    return this.ingestionService.registerDeviceMapping(dto);
  }
}
