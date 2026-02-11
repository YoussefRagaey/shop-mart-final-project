"use client"
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader } from '@/components/ui/card'
import { Cartcontext } from '@/Context/Cartcontext'
import { Loader, Loader2, Trash } from 'lucide-react'
import Image from 'next/image'
import React, { useContext, useState } from 'react'
import Loading from '../loading'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Checkout from '@/Mycomponents/Checkout/Checkout'
import { removeitemaction } from '../_action/removeitem.action'
import { updateproduct } from '../_action/updateproductq.action'
import { clearcartaction } from '../_action/clearcart.action'

export default function Cart() {
  let {cartdata,isloading,getcart,setCartdata}=useContext(Cartcontext)
  const [isremoving, setIsremoving] = useState<string|null>(null)
  const [isupdating, setIsupdating] = useState<string|null>(null)
  const [isclearing, setIsclearing] = useState<boolean>(false)
  const router = useRouter();
  
  if(typeof cartdata?.data.products[0]?.product=="string" || cartdata==null){
    getcart()
  }
  async function removeitem(id:string) {
    setIsremoving(id)
    let data=await removeitemaction(id)
    if(data.status=="success"){
      toast.success("Product removed successfully")
      setCartdata(data)
      setIsremoving(null)
    }
  }
  async function updateproductq(id:string,counter:number) {
    setIsupdating(id)
    let data=await updateproduct(id,counter)
    if (data.status=="success") {
      setCartdata(data)
      setIsupdating(null)
      toast.success("Product Quantity updated successfully")
    }
  }

  async function clearcart() {
    setIsclearing(true)
    let data = await clearcartaction()
    if (data.message=="success") {
      setCartdata(null)
      toast.success("Cart deleted successfully")
      setIsclearing(false)
    }
  }


  return <>
  
  {isloading || typeof cartdata?.data.products[0]?.product=="string"?<Loading/>:cartdata?.numOfCartItems!>0?<>
  <h1 className='text-3xl font-bold ms-8 my-4'>Shopping Cart</h1>
  <p className='ms-8 font-light'>{cartdata?.numOfCartItems} items in your cart</p>
  <div className='flex items-start relative'>
    <div className='w-7/10'>
    {cartdata?.data?.products?.map((item)=><Card key={item._id} className='m-5 flex-row justify-between'>
        <div className='w-1/10'>
        <Image className='w-100 mx-5' src={item.product.imageCover} width={500} height={500} alt={item.product.title}/>
        </div>
        <div className='ms-8 w-6/10'>
          <p className='font-semibold text-xl'>{item.product.title}</p>
          <p className='my-4 font-light'>{item.product.brand.name} · {item.product.category.name}</p>
          <div className="flex items-center text-black gap-3">
            <Button disabled={item.count==1} onClick={()=>updateproductq(item.product._id,item.count-1)} className='bg-transparent text-black hover:text-black hover:bg-black/10 border cursor-pointer'>-</Button>
              {isupdating==item.product._id?<Loader2 className='animate-spin'/>: item.count}
            <Button onClick={()=>updateproductq(item.product._id,item.count+1)} className='bg-transparent text-black hover:text-black hover:bg-black/10 border cursor-pointer'>+</Button>
          </div>
        </div>
        <div className='me-8 w-3/10 text-right'>
          <p className='font-bold'>EGP {item.price.toLocaleString()}.00</p>
          <p className='font-light text-xs'>each</p>
          <div className="items-center text-black">
            <Button onClick={()=>removeitem(item.product._id)} className='p-0 mt-10 bg-transparent text-red-600 hover:text-red-600 hover:bg-transparent hover:underline cursor-pointer'>{isremoving==item.product._id&&<Loader className='animate-spin'/>} Remove</Button>
          </div>
        </div>
        
      </Card>)}

    </div>
    <div className='w-3/10 p-4 sticky top-10'>
      <Card className='mt-2 p-4'>
          <p className='font-semibold text-xl'>Order Summary</p>
          <div className='flex justify-between'>
            <div className='font-light'><p>Subtotal ({cartdata?.numOfCartItems} items)</p></div>
            <div className='font-semibold'><p>EGP {cartdata?.data.totalCartPrice.toLocaleString()}.00</p></div>
          </div>
          <div className='flex justify-between p-0'>
            <div className='font-light'><p>Shipping</p></div>
            <div className='font-semibold text-green-600'><p>Free</p></div>
          </div>
          <div className='flex justify-between border-t py-2'>
            <div className='font-bold'><p>Total</p></div>
            <div className='font-semibold'><p>{cartdata?.data.totalCartPrice}</p></div>
          </div>
          <Button onClick={()=>router.push("/products")} className='cursor-pointer text-black bg-transparent hover:text-black hover:bg-black/10 border'>Continue Shopping</Button>
          <Checkout cartid={cartdata?.cartId!}/>
      </Card>
      <div className="flex justify-end">
      <Button onClick={()=>clearcart()}  className='bg-transparent text-red-600 border hover:bg-black/10 cursor-pointer mt-2 hover:text-red-600'>{isclearing?<Loader2 className='animate-spin'/>:<Trash/>}clear cart</Button>
      </div>
    </div>
  </div>
  </>:<>
  <h1 className='text-3xl font-bold ms-8 my-4'>Shopping Cart</h1>
  <div className='flex min-h-[75vh] items-center'>
    <div className='text-center mx-auto'>
      <h1 className='text-xl font-semibold my-4'>Your Cart Is Empty</h1>
      <Link href={"/products"}>
        <Button className='cursor-pointer rounded-xl'>Add ones</Button>
      </Link>
    </div>
  </div>
  </>}

  </>
}
