"use server"

import { getusertoken } from "@/Helpers/Getusertoken"
import { Carti } from "@/interfaces/Carti"


export async function updateproduct(id:string,counter:number) {
  let token = await getusertoken()
    let response=await fetch(`${process.env.API_URL}/cart/${id}`,{
      method:"PUT",
      headers:{"Content-Type":"application/json",
        token:token!
      },
      body:JSON.stringify({count: counter})
    })
    let data:Carti=await response.json()
    return data
}