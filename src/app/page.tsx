import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center text-center">
        <div className="my-20">

        <h1 className="font-bold text-6xl">Welcome to ShopMart</h1>
        <p className="text-gray-600 text-xl my-10">
          Discover the latest technology, fashion, and lifestyle products.
          Quality guaranteed with<br/> fast shipping and excellent customer service.
        </p>
        <div className="flex gap-2 justify-center">

          <Button className="cursor-pointer px-10 py-5"><Link href={"/products"}>Shop Now</Link></Button>
          <Button className="cursor-pointer px-10 py-5 bg-transparent text-black hover:bg-gray-300 border border-black"><Link href={"/categories"}>Browse Categories</Link></Button>
        </div>
        </div>
      </div>
    </>
  );
}
