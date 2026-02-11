"use server"

import { getusertoken } from "@/Helpers/Getusertoken";
import { Wishlisti } from "@/interfaces/Wishlisti";




export async function getwishlistaction() {
    let token=await getusertoken()

    let response=await fetch(`${process.env.API_URL}/wishlist`,{
        headers:{
            token:token!
        }
    })
    let data:Wishlisti=await response.json()
    return data
}