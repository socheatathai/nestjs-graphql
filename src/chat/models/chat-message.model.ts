import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ChatMessage {
  @Field(() => ID)
  id: string;

  @Field()
  sender: string;

  @Field()
  message: string;

  @Field()
  createdAt: Date;
}
