import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('GraphQL API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('exposes users and chat operations', () => {
    return request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `
          query {
            __schema {
              queryType {
                fields {
                  name
                }
              }
              mutationType {
                fields {
                  name
                }
              }
              subscriptionType {
                fields {
                  name
                }
              }
            }
          }
        `,
      })
      .expect(200)
      .expect(({ body }) => {
        const queries = body.data.__schema.queryType.fields.map(
          (field: { name: string }) => field.name,
        );
        const mutations = body.data.__schema.mutationType.fields.map(
          (field: { name: string }) => field.name,
        );
        const subscriptions = body.data.__schema.subscriptionType.fields.map(
          (field: { name: string }) => field.name,
        );

        expect(queries).toEqual(
          expect.arrayContaining(['users', 'chatMessages']),
        );
        expect(mutations).toEqual(
          expect.arrayContaining(['createUser', 'sendChatMessage']),
        );
        expect(subscriptions).toEqual(
          expect.arrayContaining(['chatMessageSent']),
        );
      });
  });
});
