
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('High-Scale Energy Ingestion Engine')
    .setDescription('API for ingesting and analyzing Smart Meter and EV Fleet data. This system handles high-scale ingestion, correlates AC/DC streams, and provides efficiency analytics.')
    .setVersion('1.0')
    .addTag('Ingestion', 'Endpoints for receiving telemetry data')
    .addTag('Analytics', 'Endpoints for querying performance metrics')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
  console.log('Swagger UI is available at: http://localhost:3000/api');
}
bootstrap();
