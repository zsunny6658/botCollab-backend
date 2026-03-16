import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { BotsModule } from './bots/bots.module';
import { ConversationsModule } from './conversations/conversations.module';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [
    UsersModule,
    BotsModule,
    ConversationsModule,
    MessagesModule,
  ],
})
export class AppModule {}
