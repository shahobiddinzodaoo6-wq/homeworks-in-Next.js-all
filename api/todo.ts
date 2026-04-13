import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { IData, IResponse } from '../types/todo'
import { url } from 'inspector';
import { METHODS } from 'http';


export const TodoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://37.27.29.18:8001' }),
  tagTypes: ['todo', 'TodoById'],
  endpoints: (build) => ({
    getTodos: build.query<IResponse, null>({
      query: () => "/api/to-dos",
      providesTags: ['todo'],
    }),
    GetTodoById: build.query<IResponse, null>({
      query: (id) => `/api/to-dos/${id}`,
      providesTags: ["TodoById"]
    }),
    deleteTodos: build.mutation<any, number>({
      query: (id) => ({
        url: `/api/to-dos?id=${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['todo'],
    }),
    addUser: build.mutation<any, FormData>({
      query: (formdata) => ({
        url: `/api/to-dos`,
        method: 'POST',
        body: formdata
      }),
      invalidatesTags: ['todo']
    }),
    editUser: build.mutation<any, any>({
      query: (obj) => ({
        url: `api/to-dos`,
        method: 'PUT',
        body: obj,
      }),
      invalidatesTags: ['todo']
    }),
    checkStatus: build.mutation<any, number>({
      query: (id) => ({
        url: `/completed?id=${id}`,
        method: "PUT",
      }),
      invalidatesTags: ['todo']
    }),
    deleteImage: build.mutation<any, number>({
      query: (id) => ({
        url: `/api/to-dos/images/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['todo'],
    }),
    addImage: build.mutation<any, { id: number; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/api/to-dos/${id}/images`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['todo'],
    }),

  }),

});

export const { useGetTodosQuery, useGetTodoByIdQuery, useDeleteTodosMutation, useAddUserMutation, useEditUserMutation, useCheckStatusMutation, useAddImageMutation, useDeleteImageMutation } = TodoApi;
