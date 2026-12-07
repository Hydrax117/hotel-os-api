import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { DiscoveryService } from './discovery.service.js';
import { CreateDiscoveryResponseDto } from './dto/create-discovery-response.dto.js';

/** Simple shared-secret guard: the frontend proxies reads with the
 *  x-admin-token header, which must match DISCOVERY_ADMIN_TOKEN in .env. */
class AdminTokenGuard {
  canActivate(context: import('@nestjs/common').ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const expected = process.env['DISCOVERY_ADMIN_TOKEN'];
    if (!expected) throw new BadRequestException('DISCOVERY_ADMIN_TOKEN is not configured');
    const provided: string | undefined = request.headers['x-admin-token'];
    return provided === expected;
  }
}

@ApiTags('discovery')
@Controller('discovery-responses')
export class DiscoveryController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  /** Public — survey submissions from the traveler frontend. */
  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Submit a discovery survey response (public)' })
  create(@Body() dto: CreateDiscoveryResponseDto) {
    return this.discoveryService.create(dto);
  }

  /** Admin — read all stored survey responses. */
  @Get()
  @UseGuards(AdminTokenGuard)
  @ApiOperation({ summary: 'List survey responses (admin token required)' })
  findAll() {
    return this.discoveryService.findAll();
  }
}
