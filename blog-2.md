# How `Pick` and `Omit` Keep Your TypeScript Code DRY

## Introduction

Repeating yourself in code is a red flag. When the same structure is copy-pasted and tweaked across multiple places, a single change to the original forces updates everywhere — and it's easy to miss one. TypeScript's `Pick` and `Omit` utility types solve this by letting you derive specialized types directly from a master interface, keeping your codebase (DRY) (Don't Repeat Yourself).

---

## The Problem: Duplicated Interfaces

Imagine a master `User` interface used throughout your app:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}
```

Now you need a type for the public profile (no `password`), and another for the login form (only `email' and `password`). Without utility types, you'd write separate interfaces by hand:

```typescript
// Duplicated, fragile
interface PublicProfile {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

interface LoginForm {
  email: string;
  password: string;
}
```

If you ever rename `email` to `emailAddress` in `User`, you must update every copy. Miss one and you have a type mismatch.

---

 <!-- `Pick`: Select Only What You Need -->

`Pick<T, K>` creates a new type by selecting a subset of keys `K` from type `T`.

```typescript
type LoginForm = Pick<User, "email" | "password">;
// Result: { email: string; password: string }

type UserPreview = Pick<User, "id" | "name">;
// Result: { id: number; name: string }
```

Now these types are *derived* from `User`. Rename a property in `User` and TypeScript will immediately flag every `Pick` that references the old name — no manual hunting required.

---

 <!-- `Omit`: Exclude What You Don't Want -->

`Omit<T, K>` is the complement: it creates a new type with all keys of `T` *except* those in `K`.

typescript:
type PublicProfile = Omit<User, "password">;
// Result: { id: number; name: string; email: string; createdAt: Date }

type UserWithoutMeta = Omit<User, "id" | "createdAt">;
// Result: { name: string; email: string; password: string }


Use `Omit` when you want *most* of a type but need to strip one or two sensitive or irrelevant fields.


 <!-- Choosing Between `Pick` and `Omit` -->

| Situation | Use |
|---|---|
| You want a few specific fields | `Pick` |
| You want everything except a few fields | `Omit` |
| Excluding sensitive data (e.g. `password`) | `Omit` |
| Building a focused form or DTO | `Pick` |

---

 <!-- Real-World Example -->

typescript:
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  internalCode: string;
}

// For the public store — hide internal details
type PublicProduct = Omit<Product, "stock" | "internalCode">;

// For the create-product form — id is auto-generated
type CreateProductDto = Omit<Product, "id">;

// For the inventory dashboard — only what's needed
type InventoryItem = Pick<Product, "id" | "name" | "stock">;
```

All three types stay perfectly in sync with `Product` automatically.

---

## Conclusion

`Pick` and `Omit` turn your master interfaces into a single source of truth. Instead of scattering duplicate type definitions across your codebase, you derive what you need on the fly. The result is less code to maintain, zero risk of types drifting out of sync, and a codebase that's genuinely DRY.
