import { Body, Controller, Post } from "@nestjs/common";
import { ApiBearerAuth } from "@nestjs/swagger";
import { NotificationService } from "./notification.service.js";
import { NotificationSendToUserDTO } from "./dto/notification.dto.js";

@ApiBearerAuth('access-token')
@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post('send-to-user')
  sendToUser(@Body() dto: NotificationSendToUserDTO) {
    return this.notificationService.sendToUser(dto);
  }
}