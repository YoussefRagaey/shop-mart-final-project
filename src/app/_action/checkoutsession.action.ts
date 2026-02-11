"use server"

import { getusertoken } from "@/Helpers/Getusertoken"
import { ShippingAddress } from "@/interfaces/orderi"


export async function checkoutsessionaction(cartid:string,shippingAddress:ShippingAddress) {
  let token = await getusertoken()
        let response=await fetch(`${process.env.API_URL}/orders/checkout-session/${cartid}?url=http://localhost:3000`,{
      method:"POST",
      headers:{
        "Content-Type": "application/json",
        token:token!
        
      },
      body:JSON.stringify({shippingAddress})
    })
    let data= await response.json()
    return data
}