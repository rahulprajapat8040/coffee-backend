import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { NotificationType } from '../../../lib/utils/enums/enum.js';

export class NotificationDTO {
  @ApiProperty({ example: 'Your order is confirmed' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ example: 'Dear user your order is confirmed' })
  @IsNotEmpty()
  @IsString()
  body: string;

  @ApiProperty({
    example: { orderId: 'odr-122' },
    description: 'additional data',
  })
  @IsOptional()
  data: object;
}

export class NotificationSendToUserDTO extends NotificationDTO {
  @ApiProperty({ example: 'user-id-uuid', description: 'user id' })
  @IsNotEmpty()
  @IsUUID('4')
  userId: string;

  @ApiProperty({
    example: NotificationType.ORDER_CREATED,
    description: 'Notification type',
    enum: NotificationType,
  })
  @IsNotEmpty()
  @IsEnum(NotificationType)
  notificationType: NotificationType;
}

export class NotificationSendToAdmin extends NotificationDTO {
  @ApiProperty({
    example: NotificationType.ORDER_CREATED,
    description: 'Notification type',
    enum: NotificationType,
  })
  @IsNotEmpty()
  @IsEnum(NotificationType)
  notificationType: NotificationType;
}