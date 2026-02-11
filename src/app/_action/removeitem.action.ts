"use server"

import { getusertoken } from "@/Helpers/Getusertoken"
import { Carti } from "@/interfaces/Carti"


export async function removeitemaction(id:string) {
  let token = await getusertoken()
    let response=await fetch(`${process.env.API_URL}/cart/${id}`,{
      method:"DELETE",
      headers:{
        token:token!
      }
    })
    let data:Carti=await response.json()
    return data
}