"use server"

import { getusertoken } from "@/Helpers/Getusertoken";
import { Wishlisti } from "@/interfaces/Wishlisti";




export async function removewishlistitem(id:string) {
    let token=await getusertoken()

    let response=await fetch(`${process.env.API_URL}/wishlist/${id}`,{
        method:"DELETE",
        headers:{
            "content-type":"application/json",
            token:token!
        }
    })
    let data:Wishlisti=await response.json()
    return data
}