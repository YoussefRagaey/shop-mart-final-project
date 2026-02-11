"use server"

import { getusertoken } from "@/Helpers/Getusertoken"


export async function addtocartaction(productid:string) {
  let token = await getusertoken()
        let response=await fetch(`${process.env.API_URL}/cart`,{
      method:"POST",
      headers:{
        "Content-Type": "application/json",
        token:token!
        
      },
      body:JSON.stringify({productId: productid})
    })
    let data= await response.json()
    return data
}