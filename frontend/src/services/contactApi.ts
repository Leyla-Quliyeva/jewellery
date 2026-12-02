import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export const contactApi = createApi({
  reducerPath: "contactApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api",
  }),
  endpoints: (builder) => ({
    sendMessage: builder.mutation<{ success: boolean }, ContactForm>({
      query: (data) => ({
        url: "/contact",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useSendMessageMutation } = contactApi;
