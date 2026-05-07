import { Args, Mutation, Query, Resolver, Subscription } from '@nestjs/graphql';
import { ChatService } from './chat.service';
import { SendChatMessageInput } from './dto/send-chat-message.input';
import { ChatMessage } from './models/chat-message.model';

@Resolver(() => ChatMessage)
export class ChatResolver {
  constructor(private readonly chatService: ChatService) {}

  @Mutation(() => ChatMessage)
  sendChatMessage(@Args('input') input: SendChatMessageInput) {
    return this.chatService.sendMessage(input);
  }

  @Query(() => [ChatMessage], { name: 'chatMessages' })
  chatMessages() {
    return this.chatService.findAll();
  }

  @Subscription(() => ChatMessage, { name: 'chatMessageSent' })
  chatMessageSent() {
    return this.chatService.chatMessageSent();
  }
}
