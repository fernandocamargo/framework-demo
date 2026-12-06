import { isNumber, isRecord, isText } from "@/helpers/message";
import type {
  Category,
  Detailed,
  Listed,
  Listing,
  Product,
  Results,
  Review,
} from "@/services/products/types";

export const isListed = (value: unknown): value is Listed =>
  isRecord(value) &&
  "id" in value &&
  isNumber(value.id) &&
  Number.isInteger(value.id) &&
  value.id > 0 &&
  "title" in value &&
  typeof value.title === "string" &&
  "category" in value &&
  typeof value.category === "string" &&
  "price" in value &&
  isNumber(value.price) &&
  value.price >= 0 &&
  "stock" in value &&
  isNumber(value.stock) &&
  Number.isInteger(value.stock) &&
  value.stock >= 0;

export const isListing = (value: unknown): value is Listing =>
  isRecord(value) &&
  "products" in value &&
  Array.isArray(value.products) &&
  value.products.every(isListed) &&
  "total" in value &&
  isNumber(value.total) &&
  Number.isInteger(value.total) &&
  value.total >= 0 &&
  value.products.length === value.total;

export const isCategory = (value: unknown): value is Category =>
  isRecord(value) &&
  "name" in value &&
  typeof value.name === "string" &&
  "slug" in value &&
  typeof value.slug === "string";

export const isCategories = (value: unknown): value is Category[] =>
  Array.isArray(value) && value.every(isCategory);

export const isProduct = (value: unknown): value is Product =>
  isListed(value) &&
  (!("brand" in value) || typeof value.brand === "string") &&
  "description" in value &&
  typeof value.description === "string" &&
  "rating" in value &&
  isNumber(value.rating) &&
  value.rating >= 0 &&
  value.rating <= 5 &&
  "thumbnail" in value &&
  typeof value.thumbnail === "string";

export const isResults = (value: unknown): value is Results =>
  isRecord(value) &&
  "products" in value &&
  Array.isArray(value.products) &&
  value.products.every(isProduct) &&
  "total" in value &&
  isNumber(value.total) &&
  Number.isInteger(value.total) &&
  value.total >= value.products.length;

export const isComplete = (value: unknown): value is Results =>
  isResults(value) && value.products.length === value.total;

export const isDetailed = (value: unknown): value is Detailed =>
  isProduct(value) &&
  "images" in value &&
  Array.isArray(value.images) &&
  value.images.every(isText);

export const isReview = (value: unknown): value is Review =>
  isRecord(value) &&
  "comment" in value &&
  typeof value.comment === "string" &&
  "date" in value &&
  typeof value.date === "string" &&
  Number.isFinite(Date.parse(value.date)) &&
  "rating" in value &&
  isNumber(value.rating) &&
  value.rating >= 1 &&
  value.rating <= 5 &&
  "reviewerName" in value &&
  typeof value.reviewerName === "string";

export const isReviews = (value: unknown): value is { reviews: Review[] } =>
  isRecord(value) &&
  "reviews" in value &&
  Array.isArray(value.reviews) &&
  value.reviews.every(isReview);
