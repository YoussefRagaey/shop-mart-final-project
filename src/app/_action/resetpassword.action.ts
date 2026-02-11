"use server"

import { resetpassi } from "@/interfaces/resetpassi"
import { Userformi } from "@/interfaces/Userformi"


export async function resetpasswordaction(value:resetpassi) {
      let response=await fetch(`${process.env.API_URL}/auth/resetPassword`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(value)
    })
    let data=await response.json()
    return data
}