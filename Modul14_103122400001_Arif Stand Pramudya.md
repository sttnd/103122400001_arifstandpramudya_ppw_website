# Modul 14 — Deploy
**Nama:** Arif Stand Pramudya

**NIM:** 103122400001

**Kelas:** S1SE-08-02

## Kode sumber

Diubah di [main.ts](inventaris-be/src/main.ts), [prisma.config.ts](inventaris-be/prisma.config.ts), [package.json](inventaris-be/package.json), [package-lock.json](inventaris-be/package-lock.json), [.env.example backend](inventaris-be/.env.example), [.gitignore frontend](inventaris-fe/.gitignore), [api.ts](inventaris-fe/src/api.ts), dan [.env.example frontend](inventaris-fe/.env.example)

## Output

![alt text](image-8.png)

![alt text](image-9.png)

![alt text](image-10.png)

Link Frontend: [Inventaris Toko di Vercel](https://103122400001-arifstandpramudya-ppw.vercel.app)

Link Backend: [API NestJS di Vercel](https://103122400001-arifstandpramudya-ppw-blue.vercel.app/products)

Database: PostgreSQL di Supabase. Migrasi Prisma berhasil diterapkan.

## Deskripsi Program

Aplikasi **Inventaris Toko** dideploy dengan frontend React + Vite di Vercel, backend NestJS sebagai Vercel Function, dan PostgreSQL di Supabase. Backend mengakses Supabase melalui Transaction pooler untuk request aplikasi; Prisma menggunakan Session pooler untuk migrasi database.

URL API dan konfigurasi CORS diatur melalui environment variables. `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, dan `GEMINI_API_KEY` tidak dimasukkan ke frontend atau repository. Environment backend Vercel menggunakan Node.js 24 dan dukungan `require()` untuk dependency ESM.

Endpoint API, CORS, dan bundle frontend production berhasil diverifikasi. Pengujian browser untuk register, login, tambah produk, penyimpanan data, dan generate produk dengan Gemini juga berhasil.