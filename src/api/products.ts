import { useQuery } from "@tanstack/react-query";
import apiInstance from "./index";
import type { IProduct, IProductsResponse } from "../types";

export type ProductSortBy = "default" | "title" | "price" | "stock";
export type SortOrder = "asc" | "desc";

export const getProducts = (
  page = 1,
  limit = 12,
  sortBy?: ProductSortBy,
  order?: SortOrder
) => {
  return useQuery({
    queryKey: ["products", page, limit, sortBy, order],
    queryFn: async () => {
      const skip = (page - 1) * limit;
      const response = await apiInstance.get<IProductsResponse>("/products", {
        params: { limit, skip, sortBy, order },
      });
      return response.data;
    },
  });
};

export const getProductById = (id?: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const response = await apiInstance.get<IProduct>(`/products/${id}`);
      return response.data;
    },
    enabled: Boolean(id),
  });
};

