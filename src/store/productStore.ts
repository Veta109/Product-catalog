import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { IProduct } from "../types";

interface IProductStore {
  products: IProduct[];
  selectedProduct: IProduct | null;
  setProducts: (data: IProduct[]) => void;
  setSelectedProduct: (data: IProduct | null) => void;
  clearSelectedProduct: () => void;
}

export const productStore = create<IProductStore>()(
  devtools((set) => ({
    products: [],
    selectedProduct: null,
    setProducts: (data) => set({ products: data }),
    setSelectedProduct: (data) => set({ selectedProduct: data }),
    clearSelectedProduct: () => set({ selectedProduct: null }),
  }))
);

