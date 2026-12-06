import { isNumber, isRecord } from "@/helpers/message";
import type { Cart, Product, Summary, User } from "@/services/orders/types";

export const isCount = (value: unknown): value is number =>
  isNumber(value) && Number.isInteger(value) && value >= 0;

export const isIdentifier = (value: unknown): value is number =>
  isCount(value) && value > 0;

export const isSummary = (value: unknown): value is Summary =>
  isRecord(value) &&
  "id" in value &&
  isIdentifier(value.id) &&
  "userId" in value &&
  isIdentifier(value.userId) &&
  "discountedTotal" in value &&
  isNumber(value.discountedTotal) &&
  value.discountedTotal >= 0 &&
  "totalProducts" in value &&
  isCount(value.totalProducts) &&
  "totalQuantity" in value &&
  isCount(value.totalQuantity);

export const isProduct = (value: unknown): value is Product =>
  isRecord(value) &&
  "id" in value &&
  isIdentifier(value.id) &&
  "discountedTotal" in value &&
  isNumber(value.discountedTotal) &&
  value.discountedTotal >= 0 &&
  "price" in value &&
  isNumber(value.price) &&
  value.price >= 0 &&
  "quantity" in value &&
  isCount(value.quantity) &&
  "thumbnail" in value &&
  typeof value.thumbnail === "string" &&
  "title" in value &&
  typeof value.title === "string";

export const isCart = (value: unknown): value is Cart =>
  isSummary(value) &&
  "products" in value &&
  Array.isArray(value.products) &&
  value.products.every(isProduct);

export const isUser = (value: unknown): value is User =>
  isRecord(value) &&
  "id" in value &&
  isIdentifier(value.id) &&
  "firstName" in value &&
  typeof value.firstName === "string" &&
  "lastName" in value &&
  typeof value.lastName === "string" &&
  "address" in value &&
  isRecord(value.address) &&
  "address" in value.address &&
  typeof value.address.address === "string" &&
  "city" in value.address &&
  typeof value.address.city === "string" &&
  "country" in value.address &&
  typeof value.address.country === "string" &&
  "postalCode" in value.address &&
  typeof value.address.postalCode === "string" &&
  "stateCode" in value.address &&
  typeof value.address.stateCode === "string";

export const isCarts = (
  value: unknown,
): value is { carts: Summary[]; total: number } =>
  isRecord(value) &&
  "carts" in value &&
  Array.isArray(value.carts) &&
  value.carts.every(isSummary) &&
  "total" in value &&
  isCount(value.total) &&
  value.carts.length === value.total;

export const isUsers = (
  value: unknown,
): value is { total: number; users: User[] } =>
  isRecord(value) &&
  "users" in value &&
  Array.isArray(value.users) &&
  value.users.every(isUser) &&
  "total" in value &&
  isCount(value.total) &&
  value.users.length === value.total;
