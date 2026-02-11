import { getusertoken } from "@/Helpers/Getusertoken"
import { Carti } from "@/interfaces/Carti"
import { NextResponse } from "next/server"

export async function GET() {
        let token=await getusertoken()
    
            let response=await fetch(`${process.env.API_URL}/cart`,{
            headers:{
                token:token!
            }
        })
        let data:Carti=await response.json()
        return NextResponse.json(data)

}