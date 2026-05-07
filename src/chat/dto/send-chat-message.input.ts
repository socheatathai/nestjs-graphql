import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class SendChatMessageInput {
  @Field()
  sender: string;

  @Field()
  message: string;
}
