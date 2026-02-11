import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { producti } from '@/interfaces/Producti';
import Addtocart from '@/Mycomponents/Addtocart/Addtocart';
import { Star } from 'lucide-react';
import { Params } from 'next/dist/server/request/params'
import Image from 'next/image';
import Link from 'next/link'
import Addtowishlist from '@/Mycomponents/Addtowishlist/Addtowishlist';


export default async function page({params}:{params:Params}) {
  let {brandid}=await params
  console.log(brandid);
  
  let response=await fetch(`${process.env.API_URL}/products/?brand=${brandid}`)
  let {data}:{data:producti[]}=await response.json()
  console.log(data);
  
    if(data?.length==0){
    return<>
    <div className='min-h-[75vh] flex items-center justify-center'>
      <p className='text-xl '>No products found in this category.</p>
    </div>
    </>
  }


  return <>
  <h1 className='text-3xl font-bold ms-2 my-4'>{data[0]?.brand.name}</h1>
  <p className='ms-1 font-light'>Products from this brand</p>
      <div className='flex flex-wrap my-2'>
    {data.map((product:producti)=><div key={product._id} className="sm:w-100 md:w-1/2 lg:w-1/4 p-2">
    

<Card >
  <Link href={`/products/${product.id}`}>
  <CardHeader>
    <Image className='w-full' src={product.images[1]} alt={product.title} width={500} height={500}/>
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
