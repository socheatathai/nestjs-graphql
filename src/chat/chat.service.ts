import { Injectable } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { PrismaService } from '../prisma/prisma.service';
import { SendChatMessageInput } from './dto/send-chat-message.input';
import { ChatMessage } from './models/chat-message.model';

export const CHAT_MESSAGE_SENT = 'chatMessageSent';

type ChatEvents = {
  [CHAT_MESSAGE_SENT]: {
    chatMessageSent: ChatMessage;
  };
};

@Injectable()
export class ChatService {
  private readonly pubSub = new PubSub<ChatEvents>();

  constructor(private readonly prisma: PrismaService) {}

  async sendMessage(input: SendChatMessageInput): Promise<ChatMessage> {
    const chatMessage = await this.prisma.chatMessage.create({
      data: input,
    });

    await this.pubSub.publish(CHAT_MESSAGE_SENT, {
      chatMessageSent: chatMessage,
    });

    return chatMessage;
  }

  findAll() {
    return this.prisma.chatMessage.findMany({
      orderBy: { createdAt: 'asc' },
    });
  }

  chatMessageSent() {
    return this.pubSub.asyncIterableIterator<
      ChatEvents[typeof CHAT_MESSAGE_SENT]
    >(CHAT_MESSAGE_SENT);
  }
}
