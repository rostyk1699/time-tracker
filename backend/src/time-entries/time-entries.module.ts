import { Module } from '@nestjs/common';
import { TimeEntriesService } from './time-entries.service';
import { TimeEntriesController } from './time-entries.controller';
import { PrismaService } from '../prisma.service'; 

/**
 * The TimeEntriesModule handles all logic related to logging work hours.
 * It encapsulates the controller for routing and providers for business logic.
 */
@Module({
  // Controllers are responsible for handling incoming requests and returning responses
  controllers: [TimeEntriesController],
  
  // Providers are used to inject logic and services into other parts of the module
  providers: [
    TimeEntriesService, 
    PrismaService // PrismaService is required here for database interaction in TimeEntriesService
  ],
})
export class TimeEntriesModule {}