import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { AuthService } from './auth.service';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class AuthGateway {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('AuthGateway');

  constructor(private readonly authService: AuthService) {}

  @SubscribeMessage('update-session-time')
  async handleSessionTime(
    @MessageBody() data: { userId: string; deviceId: string; time: number },
  ) {
    if (!data.userId || !data.deviceId || !data.time) {
      return;
    }

    try {
      await this.authService.updateSessionTime(
        data.userId,
        data.deviceId,
        data.time,
      );
    } catch (error) {
      this.logger.error(
        `Failed to update session time for ${data.userId}`,
        error.stack,
      );
    }
  }
}
