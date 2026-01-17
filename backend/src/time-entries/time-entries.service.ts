import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateTimeEntryDto } from './dto/create-time-entry.dto';

@Injectable()
export class TimeEntriesService {
  constructor(private prisma: PrismaService) {}

  /**
   * Creates a new time entry after validating daily hour limits
   * @param dto Data transfer object containing entry details
   */
  async create(dto: CreateTimeEntryDto) {
    // 1. Fetch all existing entries for the specified date to calculate current load
    const existingEntries = await this.prisma.timeEntry.findMany({
      where: { 
        date: new Date(dto.date) 
      }
    });

    // 2. Sum up hours already logged for this specific day
    const totalHours = existingEntries.reduce((sum, entry) => sum + entry.hours, 0);

    // 3. Business Logic Validation: Ensure total daily hours do not exceed 24
    if (totalHours + dto.hours > 24) {
      throw new BadRequestException('Total hours for this day cannot exceed 24');
    }

    // 4. Persistence: Save the new time entry to the database
    return this.prisma.timeEntry.create({
      data: {
        ...dto,
        // Ensure the date string is converted to a proper JavaScript Date object
        date: new Date(dto.date),
      },
    });
  }

  /**
   * Retrieves all time entries from the database
   * @returns List of entries sorted by date in descending order
   */
  async findAll() {
    return this.prisma.timeEntry.findMany({
      orderBy: {
        date: 'desc',
      }
    });
  }
}