import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT ?? 3000;

  await app.listen(port);

  console.log(`GraphQL endpoint: http://localhost:${port}/graphql`);
  console.log(`GraphQL subscriptions: ws://localhost:${port}/graphql`);
}
bootstrap();
