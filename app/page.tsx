"use client"

import { useAddImageMutation, useAddUserMutation, useCheckStatusMutation, useDeleteImageMutation, useDeleteTodosMutation, useEditUserMutation, useGetTodosQuery } from "@/api/todo";
import { IData } from "@/types/todo";
import { Button, Input, Modal } from "antd";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";


export default function Home() {

  const { data, isLoading, error } = useGetTodosQuery(null);

  const [deleteTodos] = useDeleteTodosMutation()
  const [addUser] = useAddUserMutation()
  const [editUser] = useEditUserMutation()
  const [checkStatus] = useCheckStatusMutation()
  const [addImage] = useAddImageMutation()
  const [deletImage] = useDeleteImageMutation()
  const [idx, setIdx] = useState<null | number>(null)
  const { control, register, handleSubmit, setValue, reset } = useForm()


  const [addModal, setAddmodal] = useState(false)
  const [editModal, setEditmodal] = useState(false)


  const onSubmit = async (value) => {
    if (!idx) {
      const formData = new FormData()
      formData.append("Name", value.name)
      formData.append("Description", value.description)
      for (let i = 0; i < value.images.length; i++) {
        formData.append("Images", value.images[i])
      }
      await addUser(formData)
      setAddmodal(false)
      reset()

    } else {
      await editUser({
        id: idx,
        name: value.name,
        description: value.description,
      })
      setEditmodal(false)

    }
  }
  const onImage = async (data: any) => {
    const formData = new FormData()
      for (let i = 0; i < data.images.length; i++) {
        formData.append("Images", data.images[i])
      }

  }


  const handleUser = (user: IData) => {
    setValue("name", user.name),
      setValue("description", user.description),
      setIdx(user.id)
  }


  // if (isLoading) return <h1 className="text-center text-4xl mt-[100px]">Загрузка данных...</h1>;
  // if (error) return <pre className="text-red-500 m-[100px]">Произошла ошибка запроса: {JSON.stringify(error, null, 2)}</pre>;
  return (
    <>
      <Button type="primary" onClick={() => setAddmodal(true)}>Add New User</Button>
      <div className="flex m-[100px] flex-wrap gap-[30px]">
        {
          data?.data?.map((user: IData) => {
            return (
              <div key={user.id} className="w-[330px] h-[400px] rounded-[20px] border-[1px] border-gray-300 text-center">
                {
                  user?.images?.map((img) => {
                    return <div key={img.id}>
                      <img className="h-[200px] w-full" src={`http://37.27.29.18:8001/images/${img.imageName}`} alt="" />
                      <div className="flex justify-center gap-[20px]">
                        <Button>add</Button>
                        <Button onClick={() => deletImage(img.id)} danger>del</Button>
                      </div>
                    </div>
                  })
                }

                <h1 className="text-[20px] mt-[20px]">{user.name}</h1>
                {
                  user.isCompleted && (
                    <h1 className="text-green-700">Active</h1>
                  )
                }
                {
                  !user.isCompleted && (
                    <p className="text-red-500">Inactive</p>
                  )
                }
                <h1>{user.description}</h1>
                <div className="flex justify-center gap-[20px] mt-[20px]">
                  <img onClick={() => deleteTodos(user.id)} src="/delete.svg" alt="" />
                  <img onClick={() => {
                    setEditmodal(true)
                    handleUser(user)
                  }} src="/edit.svg" alt="" />
                  <Link href={`/info/${user.id}`}>
                    <img src="/info.svg" alt="" />
                  </Link>
                  <input checked={user.isCompleted} onChange={() => checkStatus(user.id)} type="checkbox" />
                </div>
              </div>
            )
          })
        }
      </div>



      <Modal
        title="Add Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={addModal}
        onCancel={() => setAddmodal(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <input
            type="file"
            multiple
            {...register("images")}
          />
          <button type="submit" >Save</button>
        </form>
      </Modal>


      <Modal
        title="Edit  Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={editModal}
        onCancel={() => setEditmodal(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <button type="submit" >Save</button>
        </form>
      </Modal>
    </>
  );
}
