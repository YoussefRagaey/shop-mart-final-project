import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Brand, Category } from '@/interfaces/Producti'
import Image from 'next/image'
import Link from 'next/link'

export default async function Brands() {

  let response=await fetch(`${process.env.API_URL}/brands`)
  let {data}=await response.json()
  
  return <>
  <h1 className='text-4xl font-bold ms-2 my-4'>Brands</h1>
  <div className='container flex flex-wrap'>
    {data.map((brand:Brand)=>    <div key={brand._id} className="sm:w-100 md:w-1/2 lg:w-1/4">
      <div className="inner p-4">
        <Link href={`/brands/${brand._id}`}>
          <Card className='hover:shadow-xl transition-all'>

  <CardContent>
    <Image className='w-100' src={brand.image} width={500} height={500} alt={brand.name}/>
  </CardContent>
  <CardHeader className='text-center font-semibold text-xl'>
    <p>{brand.name}</p>
  </CardHeader>
</Card>
        </Link>

      </div>
    </div>)}

  </div>
  </>
}
