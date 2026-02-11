"use server"

import { getusertoken } from "@/Helpers/Getusertoken"
import { Changepass } from "@/interfaces/changeuseroassi"


export async function changepasswordaction(value:Changepass) {
      let token = await getusertoken()
      let response=await fetch(`${process.env.API_URL}/users/changeMyPassword`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json",
        token:token!
      },
      body:JSON.stringify(value)
    })
    let data=await response.json()
    return data
}