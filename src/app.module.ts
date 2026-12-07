import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { createObserveModule } from '@nestjs/observe';
import { BullModule } from '@nestjs/bullmq';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { HotelsModule } from './hotels/hotels.module.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { SearchModule } from './search/search.module.js';
import { BookingsModule } from './bookings/bookings.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';
import { SubscriptionsModule } from './subscriptions/subscriptions.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { AdminModule } from './admin/admin.module.js';
import { HotelApplicationsModule } from './hotel-applications/hotel-applications.module.js';

import { ApiKeysModule } from './api-keys/api-keys.module.js';
import { RoomServiceModule } from './room-service/room-service.module.js';
import { PromotionsModule } from './promotions/promotions.module.js';
import { ResourcesModule } from './resources/resources.module.js';
import { DiscoveryModule } from './discovery/discovery.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'hotel-os-api',
    }),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const tls = config.get('REDIS_TLS') === 'true';
        return {
          connection: {
            host: config.get('REDIS_HOST') ?? 'localhost',
            port: config.get<number>('REDIS_PORT') ?? 6379,
            ...(tls && { tls: {} }),
          },
        };
      },
    }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ([{
        ttl: config.get<number>('THROTTLE_TTL') ?? 60000,
        limit: config.get<number>('THROTTLE_LIMIT') ?? 10,
      }]),
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    HotelsModule,
    InventoryModule,
    SearchModule,
    BookingsModule,
    PaymentsModule,
    ReviewsModule,
    SubscriptionsModule,
    NotificationsModule,
    AdminModule,
    HotelApplicationsModule,
    ApiKeysModule,
    RoomServiceModule,
    PromotionsModule,
    ResourcesModule,
    DiscoveryModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
