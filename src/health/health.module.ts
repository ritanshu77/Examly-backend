import { Module } from '@nestjs/common';
import { HealthGateway } from './health.gateway';


@Module({
  providers: [HealthGateway],
})
export class HealthModule {}
