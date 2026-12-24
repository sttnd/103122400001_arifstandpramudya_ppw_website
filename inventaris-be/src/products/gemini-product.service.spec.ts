import { ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import type { Mock } from 'vitest';
import { GeminiProductService } from './gemini-product.service.js';

describe('GeminiProductService', () => {
  let service: GeminiProductService;
  let fetchMock: Mock;
  let apiKey: string;

  beforeEach(async () => {
    apiKey = 'test-api-key';
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GeminiProductService,
        {
          provide: ConfigService,
          useValue: {
            get: vi.fn((key: string) =>
              key === 'GEMINI_API_KEY' ? apiKey : undefined,
            ),
          },
        },
      ],
    }).compile();

    service = module.get<GeminiProductService>(GeminiProductService);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('membuat draft produk dan SKU unik dari respons Gemini', async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      name: 'Teh Melati',
                      description: 'Teh melati wangi.',
                      price: 5000,
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200 },
      ),
    );

    const result = await service.generate({
      prompt: 'Teh melati kemasan botol',
      categoryName: 'Minuman',
    });

    expect(result).toMatchObject({
      name: 'Teh Melati',
      description: 'Teh melati wangi.',
      price: 5000,
    });
    expect(result.sku).toMatch(/^AI-[A-F0-9]{16}$/);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/models/gemini-2.5-flash:generateContent'),
      expect.objectContaining({
        headers: expect.objectContaining({ 'x-goog-api-key': 'test-api-key' }),
      }),
    );
  });

  it('menolak membuat draft jika API key belum dikonfigurasi', async () => {
    apiKey = '';

    await expect(
      service.generate({ prompt: 'Teh melati', categoryName: 'Minuman' }),
    ).rejects.toThrow(ServiceUnavailableException);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('menolak draft dengan harga yang tidak valid', async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      name: 'Teh Melati',
                      description: 'Teh melati wangi.',
                      price: -1,
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200 },
      ),
    );

    await expect(
      service.generate({ prompt: 'Teh melati', categoryName: 'Minuman' }),
    ).rejects.toThrow('tidak lengkap atau tidak valid');
  });
});
