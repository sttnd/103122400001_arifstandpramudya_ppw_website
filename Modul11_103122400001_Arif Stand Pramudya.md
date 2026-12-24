# Modul 11 — JWT Auth + Keamanan Dasar
**Nama:** Arif Stand Pramudya

**NIM:** 103122400001

**Kelas:** S1SE-08-02

## Kode sumber

Diubah di [.env](inventaris-be/.env), [test.http](inventaris-be/test.http), [schema.prisma](inventaris-be/prisma/schema.prisma), [main.ts](inventaris-be/src/main.ts), [app.module.ts](inventaris-be/src/app.module.ts), [categories.controller.ts](inventaris-be/src/categories/categories.controller.ts), [products.controller.ts](inventaris-be/src/products/products.controller.ts), [api.ts](inventaris-fe/src/api.ts), dan [App.tsx](inventaris-fe/src/App.tsx)

Baru di [validate-env.ts](inventaris-be/src/config/validate-env.ts), [logger.middleware.ts](inventaris-be/src/common/middleware/logger.middleware.ts), [auth.module.ts](inventaris-be/src/auth/auth.module.ts), [auth.controller.ts](inventaris-be/src/auth/auth.controller.ts), [auth.service.ts](inventaris-be/src/auth/auth.service.ts), [register.dto.ts](inventaris-be/src/auth/dto/register.dto.ts), [login.dto.ts](inventaris-be/src/auth/dto/login.dto.ts), [jwt.strategy.ts](inventaris-be/src/auth/strategies/jwt.strategy.ts), [jwt-auth.guard.ts](inventaris-be/src/auth/guards/jwt-auth.guard.ts), [current-user.decorator.ts](inventaris-be/src/auth/decorators/current-user.decorator.ts), [auth.ts](inventaris-fe/src/auth.ts), [auth.css](inventaris-fe/src/auth.css), dan [AuthPage.tsx](inventaris-fe/src/AuthPage.tsx)


## Output

![alt text](image.png)

![alt text](image-1.png)

## Deskripsi Program

Program ini adalah aplikasi **Inventaris Toko** berbasis web untuk mengelola data kategori dan produk, dengan backend NestJS, Prisma, dan PostgreSQL serta frontend React + Vite.

Pada Modul 11, aplikasi dilengkapi autentikasi JWT sehingga hanya pengguna yang sudah login yang dapat mengakses data kategori dan produk. Pengguna dapat melakukan registrasi, login, dan logout, sedangkan kata sandi disimpan dalam bentuk hash menggunakan bcrypt.

Keamanan dasar juga diterapkan melalui Guard untuk melindungi endpoint, Middleware untuk mencatat request, helmet untuk security header, dan rate limiting untuk membatasi jumlah request.