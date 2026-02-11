"use client"
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Addtocart from '@/Mycomponents/Addtocart/Addtocart';
import { Loader } from 'lucide-react';
import Image from 'next/image';
import { log } from 'node:console'
import { getwishlistaction } from '../_action/getwishlist.action';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { producti } from '@/interfaces/Producti';
import { Wishlisti } from '@/interfaces/Wishlisti';
import { removewishlistitem } from '../_action/removewishlistitem.action';

export default function Wishlist() {

  
    
    const [fdata, setFdata] = useState<Wishlisti|null>()
    const [isloading, setIsloading] = useState(false)
    const [isremoving, setIsremoving] = useState<string|null>(null)
    async function remwishlistitem(id:string){
        setIsloading(true)
        setIsremoving(id)
        let data=await removewishlistitem(id)
        if (data.status=="success") {
            toast.success(data.message!)
        }
        setIsloading(false)
    }

useEffect(() => {
  async function fetchWishlist() {
    const data = await getwishlistaction()
    setFdata(data)
  }
  fetchWishlist()
}, [isloading])

return <>
  <h1 className='text-3xl font-bold ms-2 my-4'>Wishlist</h1>
<div className='my-5'>
    {fdata?.data.map((item:producti)=><div key={item._id} className="w-[98%] mx-auto my-4">
        <Card>
            <div className="flex items-center">

            <div className="w-1/10">
                <Image className='w-full rounded-2xl mx-2' src={item.imageCover} alt={item.title} width={500} height={500}/>
            </div>
            <div className="w-8/10 mx-auto">
                <p className='font-semibold text-xl'>{item.title}</p>
                <p className='my-4 font-light'>{item?.brand.name} · {item?.category.name}</p>
                <p className='font-semibold text-xl'>{item.price.toLocaleString()}.00 EGP</p>
                <span className='font-light text-xs'>each</span>
                <div className=" my-4 flex gap-5 items-center justify-between">
                    <Addtocart productid={item._id}/>
                    <Button onClick={()=>remwishlistitem(item._id)} className='p-0 mt-10 bg-transparent text-red-600 hover:text-red-600 hover:bg-transparent hover:underline cursor-pointer'>{isremoving==item._id?<Loader className='animate-spin'/>:""} Remove</Button>
                </div>
            </div>
            </div>
        </Card>
    </div>)}
    
</div>

  </>
}
