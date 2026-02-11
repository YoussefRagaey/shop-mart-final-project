"use server"

import { getusertoken } from "@/Helpers/Getusertoken"


export async function verifyTokenaction() {
  let token = await getusertoken()
    let response=await fetch(`${process.env.API_URL}/auth/verifyToken`,{
      headers:{
        token:token!
      }
    })
    let data=await response.json()
    return data
}