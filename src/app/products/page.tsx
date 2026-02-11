import React from 'react'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import { producti } from '@/interfaces/Producti'
import { Star } from 'lucide-react'
import Addtocart from '@/Mycomponents/Addtocart/Addtocart'
import Link from 'next/link'
import Addtowishlist from '@/Mycomponents/Addtowishlist/Addtowishlist'

export default async function Products() {

 let response=await fetch(`${process.env.API_URL}/products`)
 let {data}:{data:producti[]}=await response.json()

  return <>
  <div className='flex flex-wrap my-2'>
    {data.map((product:producti)=><div key={product._id} className="sm:w-100 md:w-1/2 lg:w-1/4 p-2 mx-auto">
    

<Card >
  <Link href={`/products/${product.id}`}>
  <CardHeader>
    <Image className='w-full' src={product.images[0]} alt={product.title} width={500} height={500}/>
    <CardDescription>{product.brand.name}</CardDescription>
    <CardTitle className='font-bold truncate'>{product.title}</CardTitle>
    <CardDescription className='text-xs'>{product.category.name}</CardDescription>
  </CardHeader>
  <CardDescription className='flex w-80 mx-auto'>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <p>({product.ratingsQuantity})</p>
  </CardDescription>
  <CardFooter className='my-0'>
    <p className='font-bold text-xl'>EGP {product.price}.00</p>
  </CardFooter>
  </Link>
  <CardFooter className='flex items-center gap-2'>
  <Addtocart productid={product._id}/>
  {/* <Button className='w-70 rounded-xl'><ShoppingCart/>Add to cart</Button> */}
  {/* <Heart/> */}
    <Addtowishlist productid={product._id}/>
  
  </CardFooter>
</Card>
    </div>
  
    )}
  </div>
  </>
}
