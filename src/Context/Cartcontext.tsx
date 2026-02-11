"use client"
import { Carti } from "@/interfaces/Carti";
import { ReactNode, useEffect, useState } from "react";
import { createContext } from "react";

export let Cartcontext=createContext<{
    cartdata:Carti|null,
    setCartdata:(value:Carti|null)=>void,
    isloading:boolean,
    setIsloading:(value:boolean)=>void,
    getcart:()=>void
}>({
    cartdata:null,
    setCartdata:()=>{},
    isloading:false,
    setIsloading:()=>{},
    getcart:()=>{}
})

export default function Cartcontexprovider({children}:{children:ReactNode}) {
    const [cartdata, setCartdata] = useState<Carti|null>(null)
    const [isloading, setIsloading] = useState(false)
    async function getcart() {
        setIsloading(true)
        let response =await fetch(`/api/get-cart`,{
            cache:"no-store"
        })
        let data:Carti=await response.json()
        setCartdata(data)
        console.log(data);
        setIsloading(false)
    }

    useEffect(() => {
      getcart()
    }, [])
    
    return <Cartcontext.Provider value={{cartdata,setCartdata,isloading,setIsloading,getcart}}>
        {children}
    </Cartcontext.Provider>
}