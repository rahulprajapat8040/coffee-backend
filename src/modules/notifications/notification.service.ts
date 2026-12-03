import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  NOTIFICATION_JOB_NAMES,
  NOTIFICATION_QUEUE,
} from '../../lib/utils/constant/notification.constants.js';
import { Queue } from 'bullmq';
import { InjectModel } from '@nestjs/sequelize';
import { Notification, User } from '../database/models/index.js';
import {
  NotificationSendToAdmin,
  NotificationSendToUserDTO,
} from './dto/notification.dto.js';
import { Role } from '../../lib/utils/enums/enum.js';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  constructor(
    @InjectModel(Notification)
    private readonly notificationModel: typeof Notification,
    @InjectModel(User) private readonly userModel: typeof User,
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

  async sendToAdmin(dto: NotificationSendToAdmin) {
    const admin = await this.getAdmin();
    await this.saveNotification({...dto, userId: admin.id});
    const notificationData = {
      ...dto,
      userId: admin.id,
      data: { ...dto.data, notificationType: dto.notificationType },
    };
    await this.notificationQueue.add(
      NOTIFICATION_JOB_NAMES.SEND_TO_ADMIN,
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
    return res;
  }

  private async getAdmin() {
    const admin = await this.userModel.findOne({ where: { role: Role.ADMIN } });
    if (!admin) {
      throw new NotFoundException('Admin account is not created yet');
    }
    return admin;
  }
}
