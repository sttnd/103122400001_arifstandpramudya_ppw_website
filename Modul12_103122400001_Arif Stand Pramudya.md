# Modul 12 — Testing + Optimisasi Performa pada Project Inventaris Toko
**Nama:** Arif Stand Pramudya

**NIM:** 103122400001

**Kelas:** S1SE-08-02

## Kode sumber

Diubah di [categories.service.spec.ts](inventaris-be/src/categories/categories.service.spec.ts), [products.service.spec.ts](inventaris-be/src/products/products.service.spec.ts), [categories.controller.spec.ts](inventaris-be/src/categories/categories.controller.spec.ts), [products.controller.spec.ts](inventaris-be/src/products/products.controller.spec.ts), [app.e2e-spec.ts](inventaris-be/test/app.e2e-spec.ts), [vitest.config.ts](inventaris-be/vitest.config.ts), [vitest.config.e2e.ts](inventaris-be/vitest.config.e2e.ts), [products.service.ts](inventaris-be/src/products/products.service.ts), [query-product.dto.ts](inventaris-be/src/products/dto/query-product.dto.ts), [schema.prisma](inventaris-be/prisma/schema.prisma), dan [prisma.service.ts](inventaris-be/src/prisma/prisma.service.ts)

Baru di [auth.service.spec.ts](inventaris-be/src/auth/auth.service.spec.ts), [inventaris.e2e-spec.ts](inventaris-be/test/inventaris.e2e-spec.ts), dan [migration.sql](inventaris-be/prisma/migrations/<timestamp>_add_product_indexes/migration.sql)


## Output

![alt text](image-2.png)

![alt text](image-3.png)

![alt text](image-4.png)

![alt text](image-5.png)

![alt text](image-1.png)


## Deskripsi Program

Program ini adalah aplikasi **Inventaris Toko** berbasis web untuk mengelola data kategori dan produk, dengan backend NestJS, Prisma, dan PostgreSQL serta autentikasi JWT.

Pada Modul 12, aplikasi dilengkapi pengujian otomatis berupa unit test dan E2E test menggunakan Vitest dan Supertest, beserta laporan coverage untuk melihat bagian kode yang sudah dijalankan oleh test.

Performa aplikasi juga dioptimalkan dengan memindahkan filter stok menipis ke database, menambahkan pagination, dan membuat index pada tabel produk. Dampak index dapat diperiksa menggunakan `EXPLAIN ANALYZE`.