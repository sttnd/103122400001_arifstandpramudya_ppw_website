import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'node:crypto';
import { GenerateProductDto } from './dto/generate-product.dto.js';

export interface GeneratedProductDraft {
  name: string;
  sku: string;
  description: string;
  price: number;
}

@Injectable()
export class GeminiProductService {
  constructor(private readonly config: ConfigService) {}

  async generate(dto: GenerateProductDto): Promise<GeneratedProductDraft> {
    const apiKey = this.config.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      throw new ServiceUnavailableException(
        'Fitur AI belum dikonfigurasi. Isi GEMINI_API_KEY di file .env backend.',
      );
    }

    const model = this.config.get<string>('GEMINI_MODEL') || 'gemini-2.5-flash';
    let response: Response;
    try {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: [
                      'Buat draft produk inventaris toko berdasarkan instruksi pengguna dan kategori.',
                      'Balas hanya JSON valid dengan properti name (string, maksimal 200 karakter), description (string, maksimal 2000 karakter), dan price (integer rupiah, minimal 0).',
                      'Nama dan deskripsi harus dalam bahasa Indonesia. Harga harus realistis dan tidak boleh memakai pemisah atau simbol mata uang.',
                      `Kategori: ${dto.categoryName}`,
                      `Instruksi produk: ${dto.prompt}`,
                    ].join('\n'),
                  },
                ],
              },
            ],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        },
      );
    } catch {
      throw new ServiceUnavailableException(
        'Tidak dapat terhubung ke API Gemini. Silakan coba lagi.',
      );
    }

    if (!response.ok) {
      throw new BadGatewayException(
        `API Gemini gagal membuat draft (HTTP ${response.status}).`,
      );
    }

    let result: unknown;
    try {
      result = await response.json();
    } catch {
      throw new BadGatewayException('Respons API Gemini bukan JSON yang valid.');
    }

    const text = this.getGeneratedText(result);
    let draft: unknown;
    try {
      draft = JSON.parse(text);
    } catch {
      throw new BadGatewayException(
        'Gemini mengembalikan draft produk dengan format yang tidak valid.',
      );
    }

    if (!this.isProductDraft(draft)) {
      throw new BadGatewayException(
        'Gemini mengembalikan data produk yang tidak lengkap atau tidak valid.',
      );
    }

    return {
      ...draft,
      sku: `AI-${randomBytes(8).toString('hex').toUpperCase()}`,
    };
  }

  private getGeneratedText(result: unknown): string {
    if (
      typeof result !== 'object' ||
      result === null ||
      !('candidates' in result) ||
      !Array.isArray(result.candidates)
    ) {
      throw new BadGatewayException('Respons API Gemini tidak berisi draft.');
    }

    const candidate: unknown = result.candidates[0];
    if (
      typeof candidate !== 'object' ||
      candidate === null ||
      !('content' in candidate) ||
      typeof candidate.content !== 'object' ||
      candidate.content === null ||
      !('parts' in candidate.content) ||
      !Array.isArray(candidate.content.parts)
    ) {
      throw new BadGatewayException('Respons API Gemini tidak berisi draft.');
    }

    const part: unknown = candidate.content.parts[0];
    if (
      typeof part !== 'object' ||
      part === null ||
      !('text' in part) ||
      typeof part.text !== 'string'
    ) {
      throw new BadGatewayException('Respons API Gemini tidak berisi draft.');
    }

    return part.text;
  }

  private isProductDraft(value: unknown): value is Omit<GeneratedProductDraft, 'sku'> {
    return (
      typeof value === 'object' &&
      value !== null &&
      'name' in value &&
      typeof value.name === 'string' &&
      value.name.trim().length > 0 &&
      value.name.length <= 200 &&
      'description' in value &&
      typeof value.description === 'string' &&
      value.description.length <= 2000 &&
      'price' in value &&
      typeof value.price === 'number' &&
      Number.isSafeInteger(value.price) &&
      value.price >= 0
    );
  }
}
