"use client"
import { addtocartaction } from '@/app/_action/addtocart.action'
import { Button } from '@/components/ui/button'
import { Cartcontext } from '@/Context/Cartcontext'
import { log } from 'console'
import { Loader, ShoppingCart } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'

export default function Addtocart({productid}:{productid:string}) {
  let {getcart,setCartdata}=useContext(Cartcontext)
  const [isloading, setIsloading] = useState(false)
  let session=useSession()
  let router= useRouter()
  async function addproduct() {
    if(session.status=="authenticated"){
          try {
      setIsloading(true)
      console.log(productid);
      let data=await addtocartaction(productid)
      // let data =await response.json()
    console.log(data);
    if(data.message=="Product added successfully to your cart"){
      // await getcart()
      setCartdata(data)
      toast.success(data.message)
    }else{
      toast.error("Failed to add product")
    }
    } catch (error) {
      setIsloading(true)
      console.log(error);
    }finally{
      setIsloading(false)
    }
    }else{
      router.push("/login")
    }

  }
  return <>
  <Button disabled={isloading} onClick={addproduct} className='w-70 rounded-xl cursor-pointer'>{isloading?<Loader className='animate-spin'/>:<ShoppingCart/>}Add to cart</Button>
  
  </>
}
