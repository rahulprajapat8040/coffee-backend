import { Processor, WorkerHost } from '@nestjs/bullmq';
import {
  NOTIFICATION_JOB_NAMES,
  NOTIFICATION_QUEUE,
} from '../../lib/utils/constant/notification.constants.js';
import { FirebaseService } from './firebase/firebase.service.js';
import { Job } from 'bullmq';

@Processor(NOTIFICATION_QUEUE)
export class NotificationProcessor extends WorkerHost {
  constructor(private readonly firebaseService: FirebaseService) {
    super();
  }

  async process(job: Job) {
    switch (job.name) {
      case NOTIFICATION_JOB_NAMES.SEND_TO_USER:
        return await this.firebaseService.sendNotification(
          job.data.userId,
          job.data,
        );
      case NOTIFICATION_JOB_NAMES.SEND_TO_ADMIN:
        console.log('dataaa ss', job.data);
        return await this.firebaseService.sendNotification(
          job.data.userId,
          job.data,
        );
      default:
        throw new Error(`Unknown notification job: ${job.name}`);
    }
  }
}
