"use client"

import { useGetTodoByIdQuery } from '@/api/todo'
import { IImage } from '@/types/todo'
import { useParams } from 'next/navigation'
import React from 'react'


const page = () => {
    const { id } = useParams()
    const { data } = useGetTodoByIdQuery(id)
    return (
        <div>
            {
                data?.data?.images?.map((img: IImage) => {
                    return <img src={"http://37.27.29.18:8001/images/" + img.imageName} />
                })
            }
           <h1> {data?.data?.name}</h1>
           <h1>{data?.data?.description}</h1>

        </div>
    )
}

export default page