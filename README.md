# Nest GraphQL Chat API

NestJS GraphQL API with Prisma/PostgreSQL, user CRUD operations, persisted chat messages, and live chat subscriptions.

## Stack

- NestJS 10
- GraphQL code-first schema
- Apollo Server
- Prisma
- PostgreSQL
- GraphQL subscriptions over WebSocket

## Setup

Install dependencies:

```bash
pnpm install
```

Create `.env` with a PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DB_NAME?schema=public"
```

Run database migrations:

```bash
pnpm exec prisma migrate dev
```

Generate Prisma Client when the schema changes:

```bash
pnpm prisma:generate
```

## Run

Development:

```bash
pnpm dev
```

Production build:

```bash
pnpm run build
pnpm run start:prod
```

By default the server runs on port `3000`.

```text
GraphQL endpoint: http://localhost:3000/graphql
GraphQL subscriptions: ws://localhost:3000/graphql
```

Use `http://localhost:3000/graphql` in the browser. The `ws://` URL is for GraphQL subscription clients, not the browser address bar.

## Prisma Models

Current database tables:

- `User`
- `ChatMessage`

The chat table is created by the `add_chat_messages` migration.

## GraphQL Examples

Create a user:

```graphql
mutation {
  createUser(input: { email: "alice@example.com", name: "Alice" }) {
    id
    email
    name
    createdAt
    updatedAt
  }
}
```

List users:

```graphql
query {
  users {
    id
    email
    name
  }
}
```

Subscribe to new chat messages:

```graphql
subscription {
  chatMessageSent {
    id
    sender
    message
    createdAt
  }
}
```

Send a chat message:

```graphql
mutation {
  sendChatMessage(input: { sender: "Alice", message: "Hello" }) {
    id
    sender
    message
    createdAt
  }
}
```

Read saved chat history:

```graphql
query {
  chatMessages {
    id
    sender
    message
    createdAt
  }
}
```

## Scripts

```bash
pnpm dev              # Start Nest once
pnpm run start:dev    # Start Nest in watch mode
pnpm run build        # Compile TypeScript
pnpm run lint         # Run ESLint with autofix
pnpm run test         # Run unit tests
pnpm run test:e2e     # Run e2e tests
pnpm prisma:migrate   # Run prisma migrate dev
pnpm prisma:generate  # Generate Prisma Client
```

## Notes

GraphQL Playground uses the legacy `subscriptions-transport-ws` protocol. The server also enables `graphql-ws` for newer clients.

If Prisma Client generation fails on Windows with an `EPERM` rename error, stop any running Nest process that is using Prisma and run the command again.
