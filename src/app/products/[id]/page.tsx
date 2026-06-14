import { Card, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { producti } from '@/interfaces/Producti';
import Addtocart from '@/Mycomponents/Addtocart/Addtocart';
import { Star } from 'lucide-react';
import { Params } from 'next/dist/server/request/params';
import Productslider from '@/Mycomponents/Productslider/Productslider';
import Addtowishlist from '@/Mycomponents/Addtowishlist/Addtowishlist';

export default async function Productid({ params }: { params: { id: string } }) {
    let {id}=await params    
    
    let response=await fetch(`${process.env.API_URL}/products/${id}`)
    let {data}:{data:producti}=await response.json()
    
  return <>
    <div className='flex justify-center items-center my-4'>
        <Card className='flex'>
    <div className='flex flex-col sm:flex-row items-center'>
        <div className=''>
        <Productslider images={data.images} title={data.title}/>
        
        </div>
        <div className=' px-2'>
            <CardDescription className='my-4'><p>{data.brand.name}</p></CardDescription>
            <CardTitle className='my-4'><p>{data.title} {}</p></CardTitle>
            <p className='my-4 w-100'>{data.description}</p>
            <CardDescription className='my-4'><p>{data.category.name}</p></CardDescription>
              <CardDescription className='flex mx-auto my-4'>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <Star color='orange' fill='orange'/>
    <p>({data.ratingsQuantity})</p>
  </CardDescription>
    <CardTitle className='my-4'><p>EGP {data.price}.00</p></CardTitle>
      <CardFooter className='flex items-center gap-2 my-4'>
  <Addtocart productid={data._id}/>
    <Addtowishlist productid={id}/>
  
  </CardFooter>
        </div>
    </div>


        </Card>
    </div>
  </>
}
