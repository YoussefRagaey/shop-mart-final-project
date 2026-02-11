"use client"
import { Card, CardDescription } from '@/components/ui/card'
import { useEffect, useState } from 'react'
import { getordersaction } from '../_action/getorders.action'
import { Order } from '@/interfaces/orderi'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from 'next/image'

export default function Allorders() {

    const [fdata, setfdata] = useState<Order[]>([])
    const [isloading, setIsloading] = useState(false)
    useEffect(() => {
  async function fetchOrders() {
    setIsloading(true)
    let data:Order=await getordersaction()
    console.log(data);
    
    setfdata(Array.isArray(data) ? data : [data])
    setIsloading(false)
  }

  fetchOrders();
}, []);
    

  return <>
  <h1 className='text-3xl font-bold ms-2 my-4'>All orders</h1>
  {isloading&&  <div className='h-screen w-full text-center flex items-center'>
  <div className='mx-auto'>
  <p className='text-2xl font-bold'><span className='text-white bg-black px-3 py-1 rounded-xl me-1'>S</span>ShopMart</p>
<div className="loader mx-auto my-2">
  <span className="inner-loader"></span>
</div>

  </div>
  </div>
}

  {fdata.map((order)=>   <div key={order.id} className='w-[98%] mx-auto my-8'>
    <Card className='min-w-full'>
      <div className='ms-4'>
      <h1 className='text-xl font-semibold my-4'>Order #{order.id}</h1>
      <CardDescription>
        <p className='my-1'>Order Date: {new Date(order.paidAt).toLocaleString("en-US")}</p>
        <p className='my-1'>Payment: {order.paymentMethodType} <span className='text-green-600'>{order.isPaid?"(Paid)":"(Not Paid)"}</span></p>
        <p className='my-1'>Delivered: <span className='text-orange-600'>{order.isDelivered?"Yes":"No"}</span></p>
        <p className='my-1'>Total: <span className='font-bold text-black'>{order.totalOrderPrice} EGP</span></p>
        <h1 className=' font-semibold my-4 text-black'>Shipping Address</h1>
        <p className='my-1'>{order.shippingAddress.details}, {order.shippingAddress.city}</p>
        <p className='my-1'>Phone: {order.shippingAddress.phone}</p>
      </CardDescription>

        <DropdownMenu>
  <DropdownMenuTrigger className='my-7' asChild>
    <Button variant="outline" className='text-black'>View Order Items</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className='bg-white'>
    <DropdownMenuGroup className=''>
      <DropdownMenuLabel className='border-b'>Order Items</DropdownMenuLabel>
      {order.cartItems.map((item)=><DropdownMenuItem key={item._id} className='cursor-pointer'>
        <div className='flex items-center'>
          <div className='w-1/10 mx-auto'>
          <Image className='w-full rounded-2xl' src={`${item.product.imageCover}`} alt='' width={500} height={500}/>
          </div>
          <div className='w-9/10 ps-2'>
            <h1 className=' font-semibold my-4 text-black'>{item.product.title}</h1>
            <CardDescription className=''><p>Qty: {item.count} | Price:{item.price} EGP</p></CardDescription>
          </div>
        </div>
      </DropdownMenuItem>)}
      
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
<CardDescription className='text-right me-4'>
  <p>Last updated: {new Date(order.updatedAt).toLocaleString("en-US")}</p>
</CardDescription>
      </div>
    </Card>
  </div>
)}
  </>
}
