"use server"

import { Userformi } from "@/interfaces/Userformi"


export async function signupaction(value:Userformi) {
      let response=await fetch(`${process.env.API_URL}/auth/signup`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(value)
    })
    let data=await response.json()
    return data
}