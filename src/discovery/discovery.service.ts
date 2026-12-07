import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDiscoveryResponseDto } from './dto/create-discovery-response.dto.js';

/** Maximum length for any string value inside the answers JSON. */
const MAX_FIELD_LENGTH = 5000;

/** Recursive sanitiser: keeps strings, numbers, booleans, arrays and plain
 *  objects, bounding every string so a malicious payload cannot bloat the row. */
function sanitiseValue(value: unknown, depth: number): unknown {
  if (depth > 4) return null;
  if (typeof value === 'string') return value.slice(0, MAX_FIELD_LENGTH);
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'boolean') return value;
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) {
    return value.slice(0, 50).map((v) => sanitiseValue(v, depth + 1));
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>).slice(0, 100)) {
      out[k.slice(0, 100)] = sanitiseValue(v, depth + 1);
    }
    return out;
  }
  return null;
}

@Injectable()
export class DiscoveryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateDiscoveryResponseDto) {
    const answers = sanitiseValue(dto.answers, 0) as unknown as Prisma.InputJsonValue;

    const response = await this.prisma.discoveryResponse.create({
      data: {
        propertyType: dto.propertyType,
        role: dto.role,
        contact: dto.contact,
        roomCount: dto.roomCount,
        answers,
        userAgent: dto.userAgent,
      },
      select: { id: true },
    });

    return { ok: true, id: response.id };
  }

  async findAll() {
    const [responses, count] = await this.prisma.$transaction([
      this.prisma.discoveryResponse.findMany({
        orderBy: { submittedAt: 'desc' },
        take: 1000,
      }),
      this.prisma.discoveryResponse.count(),
    ]);

    return { count, responses };
  }
}
