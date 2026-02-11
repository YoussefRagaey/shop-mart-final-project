"use client"
import { addtowishlistaction } from '@/app/_action/addtowishlist.action'
import { getusertoken } from '@/Helpers/Getusertoken'
import { Heart, Loader } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'


export default function Addtowishlist({productid}:{productid:string}) {
  const [iswished, setIswished] = useState(false)
  const [isloading, setIsloading] = useState(false)
    let session=useSession()
    let router= useRouter()
  
  async function addproducttowish() {
    if(session.status=="authenticated"){
    setIsloading(true)
    let data=await addtowishlistaction(productid)
    console.log(data);
    if (data.status=="success") {
          toast.success(data.message)
          setIswished(true)
    setIsloading(false)
    }else{
      toast.error(data.message)
    setIsloading(false)
    }
    }else{
      router.push("/login")
    }

  }
  return <>
  {isloading?<Loader className='animate-spin'/>:<Heart fill={`${iswished?"red":"white"}`} onClick={()=>addproducttowish()} className={`cursor-pointer`}/>}

  </>
}
