# Modul 13 — Integrasi AI
**Nama:** Arif Stand Pramudya

**NIM:** 103122400001

**Kelas:** S1SE-08-02

## Kode sumber

Diubah di [products.controller.ts](inventaris-be/src/products/products.controller.ts), [products.module.ts](inventaris-be/src/products/products.module.ts), [products.controller.spec.ts](inventaris-be/src/products/products.controller.spec.ts), [App.tsx](inventaris-fe/src/App.tsx), [api.ts](inventaris-fe/src/api.ts), [types.ts](inventaris-fe/src/types.ts), [App.css](inventaris-fe/src/App.css), dan [.env.example](inventaris-be/.env.example)

Baru di [generate-product.dto.ts](inventaris-be/src/products/dto/generate-product.dto.ts), [gemini-product.service.ts](inventaris-be/src/products/gemini-product.service.ts), dan [gemini-product.service.spec.ts](inventaris-be/src/products/gemini-product.service.spec.ts)

## Output

![alt text](image-6.png)

![alt text](image-7.png)

## Deskripsi Program

Program ini adalah aplikasi **Inventaris Toko** berbasis web untuk mengelola data kategori dan produk, dengan backend NestJS, Prisma, dan PostgreSQL serta autentikasi JWT.

Pada Modul 13, fitur AI Gemini membantu pengguna membuat draft produk baru berdasarkan deskripsi singkat dan kategori yang dipilih. Gemini menghasilkan nama, deskripsi, dan harga produk; backend membuat SKU, lalu hasilnya ditampilkan pada formulir agar pengguna dapat meninjau dan mengedit sebelum menyimpan produk.

Integrasi Gemini berjalan melalui backend menggunakan `GEMINI_API_KEY` yang disimpan di file `.env`, sehingga API key tidak dikirim ke frontend. Jika API key belum diatur, fitur inventaris lainnya tetap dapat digunakan.