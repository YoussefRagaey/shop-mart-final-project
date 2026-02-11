import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Category } from '@/interfaces/Producti';
import Image from 'next/image';
import Link from 'next/link';

export default async function Categories() {
  let response= await fetch(`${process.env.API_URL}/categories`)
  let {data}=await response.json()
  
  return <>
  <h1 className='text-3xl font-bold ms-2 my-4'>Categories</h1>
  <div className='container flex flex-wrap'>
    {data.map((cate:Category)=>    <div key={cate._id} className="sm:w-100 md:w-1/2 lg:w-1/4">
      <div className="inner p-4">
        <Link href={`/categories/${cate._id}`}>
          <Card className='hover:shadow-xl transition-all'>

  <CardContent>
    <Image className='w-100 h-100 object-cover' src={cate.image} width={500} height={500} alt={cate.name}/>
  </CardContent>
  <CardHeader className='text-center font-semibold text-xl'>
    <p>{cate.name}</p>
  </CardHeader>
</Card>
        </Link>

      </div>
    </div>)}

  </div>  </>
}
