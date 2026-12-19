import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/store/store";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface SendMessageBody {
  name: string;
  email: string;
  message: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_URL}/api`,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const contactApi = createApi({
  reducerPath: "contactApi",
  baseQuery,
  tagTypes: ["Messages"],
  endpoints: (builder) => ({
    sendMessage: builder.mutation<{ success: boolean; id: string }, SendMessageBody>({
      query: (body) => ({
        url: "/contact",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Messages"],
    }),
    getMessages: builder.query<ContactMessage[], void>({
      query: () => "/contact",
      providesTags: ["Messages"],
    }),
    markMessageRead: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/contact/${id}/read`, method: "PATCH" }),
      invalidatesTags: ["Messages"],
    }),
    deleteMessage: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/contact/${id}`, method: "DELETE" }),
      invalidatesTags: ["Messages"],
    }),
  }),
});

export const {
  useSendMessageMutation,
  useGetMessagesQuery,
  useMarkMessageReadMutation,
  useDeleteMessageMutation,
} = contactApi;