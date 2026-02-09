
import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';

@ApiTags('Analytics')
@Controller('v1/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('vehicles')
  @ApiOperation({ summary: 'List all active vehicles' })
  @ApiResponse({ status: 200, description: 'Returns list of vehicles and their current status.' })
  getAllVehicles() {
    return this.analyticsService.getAllVehicles();
  }

  @Get('meters')
  @ApiOperation({ summary: 'List all active meters' })
  @ApiResponse({ status: 200, description: 'Returns list of meters and their current status.' })
  getAllMeters() {
    return this.analyticsService.getAllMeters();
  }

  @Get('performance/:vehicleId')
  @ApiOperation({ summary: 'Get Vehicle Charging Performance (Last 24h)' })
  @ApiParam({ name: 'vehicleId', description: 'The unique vehicle ID to analyze', example: 'v1' })
  @ApiResponse({ status: 200, description: 'Returns efficiency and energy stats.' })
  @ApiResponse({ status: 404, description: 'Vehicle mapping not found.' })
  getPerformance(@Param('vehicleId') vehicleId: string) {
    return this.analyticsService.getPerformance(vehicleId);
  }
}
