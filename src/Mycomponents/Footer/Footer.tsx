import { Mail, Phone } from "lucide-react";
import React from "react";
import Link from 'next/link'

export default function Footer() {
  return (
    <>
    <div className="border-t">
      <div className="w-[80%] mx-auto flex flex-col md:flex-row flex-wrap mt-9">
        <div className="w-full md:w-1/2 lg:w-1/5">
          <div className="inner px-2">
            <h3 className="text-2xl font-bold">
              <span className="text-white bg-black px-3 py-1 me-1">S</span>
              ShopMart
            </h3>
            <p className="text-gray-600 my-4">
              Your one-stop destination for the latest technology, fashion, and
              lifestyle products. Quality guaranteed with fast shipping and
              excellent customer service.
            </p>
            <div className="flex items-center text-gray-600 my-4">
                <i className="fa-solid fa-location-dot"></i>
                <p>123 Shop Street, Octoper City, DC 12345</p>
            </div>
            <div className="flex items-center text-gray-600 my-4">
                <Phone size={20}/><p>(+20) 01093333333</p>
            </div>
            <div className="flex items-center text-gray-600 my-4">
                <Mail size={20}/><p>support@shopmart.com</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/5">
          <div className="inner px-2">
            <h3 className="mb-4 font-bold">SHOP</h3>
            <ul>
                <li className="my-2"><Link href={"/categories"} className="text-gray-600 hover:text-black">Electronics</Link></li>
                <li className="my-2"><Link href={"/categories"} className="text-gray-600 hover:text-black">Fashion</Link></li>
                <li className="my-2"><Link href={"/categories"} className="text-gray-600 hover:text-black">Home & Garden</Link></li>
                <li className="my-2"><Link href={"/categories"} className="text-gray-600 hover:text-black">Sports</Link></li>
                <li className="my-2"><Link href={"/categories"} className="text-gray-600 hover:text-black">Deals</Link></li>
            </ul>
          </div>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/5">
          <div className="inner px-2">
            <h3 className="font-bold">CUSTOMER SERVICE</h3>
            <ul>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Contact Us</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Help Center</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Track Your Order</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Returns & Exchanges</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Size Guide</Link></li>
            </ul>
          </div>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/5">
          <div className="inner px-2">
            <h3 className="font-bold">ABOUT</h3>
            <ul>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">About Shopmart</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Careers</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Press</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Investor Relations</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Sustainability</Link></li>
            </ul>
          </div>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/5">
          <div className="inner px-2">
                        <h3 className="font-bold">POLICIES</h3>
            <ul>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Privacy Policy</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Terms os Service</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Cookie Policy</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Shipping Policy</Link></li>
                <li className="my-2"><Link href={"/"} className="text-gray-600 hover:text-black">Refund Policy</Link></li>
            </ul>

          </div>
        </div>
      </div>
      </div>
    </>
  );
}
