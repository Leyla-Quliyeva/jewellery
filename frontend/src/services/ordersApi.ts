import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CreateOrderBody {
  items: OrderItem[];
  discount?: number;
  total: number;
  customer: {
    fullName: string;
    phone: string;
    city: string;
    address: string;
    note?: string;
  };
}

export interface Order extends CreateOrderBody {
  id: string;
  status: "pending" | "shipped" | "delivered";
  createdAt: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/api",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");

    headers.set("Content-Type", "application/json");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const ordersApi = createApi({
  reducerPath: "ordersApi",
  baseQuery,
  tagTypes: ["Orders"],
  endpoints: (builder) => ({
    createOrder: builder.mutation<Order, CreateOrderBody>({
      query: (body) => ({
        url: "/orders",
        method: "POST",
        body,
      }),
      invalidatesTags:["Orders"]
    }),
    getMyOrders:builder.query<Order[],void>({
      query:()=>"/orders/my",
      providesTags:["Orders"]
      
    })
  }),
});

export const { useCreateOrderMutation, useGetMyOrdersQuery } = ordersApi;
