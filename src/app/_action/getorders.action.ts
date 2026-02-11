"use server"

import { verifyTokenaction } from "./verifytoken.action";




export async function getordersaction() {
    let ownerid=await verifyTokenaction()

    let response=await fetch(`${process.env.API_URL}/orders/user/${ownerid.decoded.id}`)
    let data=await response.json()
    return data
}