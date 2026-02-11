import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedpages=["/cart","/profile","/wishlist","/allorders","/changepassword"]
const authpages=["/cart","/profile","/wishlist","/allorders","/changepassword"]
export default async function proxy(req:NextRequest){
    const token=await getToken({req})
    if (protectedpages.includes(req.nextUrl.pathname)) {
        if (token) {
            return NextResponse.next()
        }else{
           const redirecturl= new URL("/login",process.env.NEXT_URL)
            return NextResponse.redirect(redirecturl)

        }
    }
    if (authpages.includes(req.nextUrl.pathname)) {
        if (!token) {
            return NextResponse.next()
        }else{
           const redirecturl= new URL("/",process.env.NEXT_URL)
            return NextResponse.redirect(redirecturl)
        }
    }
    return NextResponse.next()
}