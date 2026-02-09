import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*', // Adjust this in production to match your frontend URL
  },
})
export class HealthGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('HealthGateway');

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    // Immediately tell the client that the server is online
    client.emit('server-status', { status: 'online', message: 'Server is running' });
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  // Optional: Method to broadcast to all clients manually if needed
  broadcastStatus(status: string) {
    this.server.emit('server-status', { status, message: `Server is ${status}` });
  }
}
