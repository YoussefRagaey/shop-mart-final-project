"use client"
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'
import React from 'react'

export default function Productslider({images,title}:{images:string[],title:string}) {
  return             <>
  <div className='w-80 mx-auto'>
    <Carousel  opts={{
    loop: true,
  }} plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}>
  <CarouselContent>
    {images.map((image:string,index)=><CarouselItem key={index}><Image className='w-100 p-2' src={image} width={500} height={500} alt={title}/></CarouselItem>)}
      </CarouselContent>
</Carousel>
  </div>
  </>
}
