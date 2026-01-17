import { Controller, Get, Post, Body } from '@nestjs/common';
import { TimeEntriesService } from './time-entries.service';
import { CreateTimeEntryDto } from './dto/create-time-entry.dto';

/**
 * The TimeEntriesController handles incoming HTTP requests for the 'time-entries' endpoint.
 * Route: http://localhost:3001/time-entries
 */
@Controller('time-entries')
export class TimeEntriesController {
  constructor(private readonly timeEntriesService: TimeEntriesService) {}

  /**
   * Handles POST requests to create a new time entry.
   * @param createTimeEntryDto - The data sent in the request body.
   * @returns The newly created time entry.
   */
  @Post()
  create(@Body() createTimeEntryDto: CreateTimeEntryDto) {
    // Delegates the creation logic to the service
    return this.timeEntriesService.create(createTimeEntryDto);
  }

  /**
   * Handles GET requests to retrieve the list of all time entries.
   * @returns An array of time entries.
   */
  @Get()
  findAll() {
    // Delegates the data retrieval logic to the service
    return this.timeEntriesService.findAll();
  }
}