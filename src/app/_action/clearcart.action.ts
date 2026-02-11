"use server"

import { getusertoken } from "@/Helpers/Getusertoken"


export async function clearcartaction() {
  let token = await getusertoken()
    let response=await fetch(`${process.env.API_URL}/cart`,{
      method:"DELETE",
      headers:{
        token:token!
      }
    })
    let data=await response.json()
    return data
}