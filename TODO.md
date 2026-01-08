# Swagger Fix - Path Mismatch

## Problem
Swagger annotations in route files don't match the actual API routes because they lack the `/api` prefix.

## Files to Update
- [x] `src/routes/auth.routes.js` - Add `/api` prefix to paths
- [x] `src/routes/category.routes.js` - Add `/api` prefix to paths
- [x] `src/routes/stockMovement.routes.js` - Add `/api` prefix to paths
- [x] `src/routes/report.routes.js` - Add `/api` prefix to paths

## Progress
- [x] Update auth.routes.js
- [x] Update category.routes.js
- [x] Update stockMovement.routes.js
- [x] Update report.routes.js

## Summary of Changes

### auth.routes.js
- `/auth/register` → `/api/auth/register`
- `/auth/login` → `/api/auth/login`

### category.routes.js
- `/categories` → `/api/categories`
- `/categories/{id}` → `/api/categories/{id}` (for GET, PUT, DELETE)

### stockMovement.routes.js
- `/stock-movements` → `/api/stock-movements`

### report.routes.js
- `/reports/stock-per-product` → `/api/reports/stock-per-product`
- `/reports/stock-per-category` → `/api/reports/stock-per-category`
- `/reports/stock-movements` → `/api/reports/stock-movements`
- `/reports/low-stock` → `/api/reports/low-stock`

