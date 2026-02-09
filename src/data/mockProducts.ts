import type { Product } from "../types/product";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "ข้าวผัด",
    sku: "FOOD001",
    price: 45,
    stock: 20,
    category: "อาหาร",
    createdAt: "2026-02-09T09:00:00.000Z",
  },
  {
    id: "2",
    name: "น้ำส้ม",
    sku: "FOOD002",
    price: 25,
    stock: 50,
    category: "เครื่องดื่ม",
    createdAt: "2026-02-09T09:05:00.000Z",
  },
  {
    id: "3",
    name: "สบู่",
    sku: "FOOD003",
    price: 35,
    stock: 0,
    category: "ของใช้",
    createdAt: "2026-02-09T09:10:00.000Z",
  },
  {
    id: "4",
    name: "เสื้อยืด",
    sku: "FOOD004",
    price: 299,
    stock: 5,
    category: "เสื้อผ้า",
    createdAt: "2026-02-09T09:15:00.000Z",
  },
  {
    id: "5",
    name: "กาแฟเย็น",
    sku: "FOOD005",
    price: 55,
    stock: 12,
    category: "เครื่องดื่ม",
    createdAt: "2026-02-09T09:20:00.000Z",
  },
];
