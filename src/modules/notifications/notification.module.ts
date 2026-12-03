import { Global, Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { NOTIFICATION_QUEUE } from '../../lib/utils/constant/notification.constants.js';
import { FirebaseProvider } from './firebase/firebase.provider.js';
import { FirebaseService } from './firebase/firebase.service.js';
import { NotificationProcessor } from './notification.processor.js';
import { NotificationService } from './notification.service.js';
import { NotificationController } from './notification.controller.js';

@Global()
@Module({
  imports: [BullModule.registerQueue({ name: NOTIFICATION_QUEUE })],
  controllers: [NotificationController],
  providers: [
    FirebaseProvider,
    FirebaseService,
    NotificationProcessor,
    NotificationService,
  ],
  exports: [NotificationService],
})
export class NotificationModule {}
