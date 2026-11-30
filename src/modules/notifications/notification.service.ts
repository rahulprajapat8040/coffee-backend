import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import {
  NOTIFICATION_JOB_NAMES,
  NOTIFICATION_QUEUE,
} from '../../lib/utils/constant/notification.constants.js';
import { Queue } from 'bullmq';
import { InjectModel } from '@nestjs/sequelize';
import { Notification } from '../database/models/index.js';
import { NotificationSendToUserDTO } from './dto/notification.dto.js';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  constructor(
    @InjectModel(Notification)
    private readonly notificationModel: typeof Notification,
    @InjectQueue(NOTIFICATION_QUEUE) private readonly notificationQueue: Queue,
  ) {}

  async sendToUser(dto: NotificationSendToUserDTO) {
    await this.saveNotification(dto);
    const notificationData = {
      ...dto,
      data: { ...dto.data, notificationType: dto.notificationType },
    };
    await this.notificationQueue.add(
      NOTIFICATION_JOB_NAMES.SEND_TO_USER,
      notificationData,
    );
  }

  private async saveNotification(dto: NotificationSendToUserDTO) {
    const { userId, title, body, data, notificationType } = dto;
    const res = await this.notificationModel.create({
      userId,
      title,
      body,
      data,
      notificationType,
    });
  }
}
