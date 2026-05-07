import { ChatService } from './chat.service';

describe('ChatService', () => {
  const chatMessage = {
    id: 'message-id',
    sender: 'Alice',
    message: 'Hello',
    createdAt: new Date('2026-05-07T00:00:00.000Z'),
    updatedAt: new Date('2026-05-07T00:00:00.000Z'),
  };

  const prisma = {
    chatMessage: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
  };

  let service: ChatService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ChatService(prisma as never);
  });

  it('saves and returns a chat message', async () => {
    prisma.chatMessage.create.mockResolvedValue(chatMessage);

    await expect(
      service.sendMessage({ sender: 'Alice', message: 'Hello' }),
    ).resolves.toEqual(chatMessage);

    expect(prisma.chatMessage.create).toHaveBeenCalledWith({
      data: { sender: 'Alice', message: 'Hello' },
    });
  });

  it('returns chat messages ordered by creation time', async () => {
    prisma.chatMessage.findMany.mockResolvedValue([chatMessage]);

    await expect(service.findAll()).resolves.toEqual([chatMessage]);

    expect(prisma.chatMessage.findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'asc' },
    });
  });
});
