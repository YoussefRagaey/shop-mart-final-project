// "use client"
// import React, { useContext, useRef, useState } from 'react'
// import { Button } from "@/components/ui/button"
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import { Field, FieldGroup } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { checkoutsessionaction } from '@/app/_action/checkoutsession.action'
// import { ShippingAddress } from '@/interfaces/orderi'
// import { useRouter } from 'next/navigation'
// import { Cartcontext } from '@/Context/Cartcontext'
// import { Loader } from 'lucide-react'
// // import { getusertoken } from '@/Helpers/Getusertoken'
// export default function Checkout({cartid}:{cartid:string}) {
//   let {getcart}=useContext(Cartcontext)
//     let router=useRouter()
//     const [isloading, setIsloading] = useState(false)
//     let detailsinput=useRef<HTMLInputElement | null>(null)
//     let cityinput=useRef<HTMLInputElement | null>(null)
//     let phoneinput=useRef<HTMLInputElement | null>(null)
//         // let shippingAddress={
//         //   details:detailsinput.current?.value,
//         //   city:cityinput.current?.value,
//         //   phone:phoneinput.current?.value
//         // }
// let shippingAddress: ShippingAddress = {
//   details: detailsinput.current?.value ?? "",
//   city: cityinput.current?.value ?? "",
//   phone: phoneinput.current?.value ?? ""
// }

//     async function checkoutsession() {
//         // let shippingAddress={
//         //   details:detailsinput.current?.value,
//         //   city:cityinput.current?.value,
//         //   phone:phoneinput.current?.value
//         // }
//           // let token = await getusertoken()
//         // let response= await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartid}?url=http://localhost:3000`,{
//         //   method:"POST",
//         //   headers:{
//         //     token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5N2ZhZTYwZDZjZmU0ZDU4NDhjYjRhOCIsIm5hbWUiOiJyYXFhIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NzAwNTk1OTMsImV4cCI6MTc3NzgzNTU5M30.6OHn0zGsc7tBik_mBuoN3hvxpA0VzVU9ez5EF9x8XCM",
//         //     "content-type":"application/json"
//         //   },
//         //   body:JSON.stringify({shippingAddress})
//         // })
//         // let data=await response.json()
//         setIsloading(true)
//         let data=await checkoutsessionaction(cartid,shippingAddress)
//         console.log(data);
//         if(data.status=="success"){
//           setIsloading(false)
//             window.location.href=data.session.url
//         }
//       }
//     async function createcashorder() {
//       setIsloading(true)
//       let response=await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartid}`,{
//         method:"POST",
//           headers:{
//             token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5N2ZhZTYwZDZjZmU0ZDU4NDhjYjRhOCIsIm5hbWUiOiJyYXFhIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NzAwNTk1OTMsImV4cCI6MTc3NzgzNTU5M30.6OHn0zGsc7tBik_mBuoN3hvxpA0VzVU9ez5EF9x8XCM",
//             "content-type":"application/json"
//           },
//           body:JSON.stringify({shippingAddress})          
//         })
//         let data=await response.json()
//         console.log(data);
//         if(data.status=="success"){
//           setIsloading(false)
//             router.push("/allorders")
//             getcart()            
//         }

//     }
//   return <>
  
//              <Dialog>
//       <form>
//         <DialogTrigger asChild>
//                 <Button className='w-full cursor-pointer bg-black text-white hover:bg-black/80 hover:text-white' variant="outline">Proceed to Checkout</Button>
//         </DialogTrigger>
//         <DialogContent className="sm:max-w-sm">
//           <DialogHeader>
//             <DialogTitle>Add Address</DialogTitle>
//             <DialogDescription>
//         Add a shipping address for your deliveries.
//             </DialogDescription>
//           </DialogHeader>
//           <FieldGroup>
//             <Field>
//               <Label >City :</Label>
//               <Input ref={cityinput} id="city" />
//             </Field>
//             <Field>
//               <Label>Details :</Label>
//               <Input ref={detailsinput} id="details" />
//             </Field>
//             <Field>
//               <Label>Phone Number :</Label>
//               <Input ref={phoneinput} id="phone"/>
//             </Field>
//           </FieldGroup>
//           <DialogFooter>
//             <DialogClose asChild>
//               <Button variant="outline">Cancel</Button>
//             </DialogClose>
//             <Button disabled={isloading} type="submit" className='cursor-pointer' onClick={()=>checkoutsession()}>{isloading?<Loader className='animate-spin'/>:"Checkout"} </Button>
//             <Button type="submit" disabled={isloading} className='cursor-pointer' onClick={()=>createcashorder()}>{isloading?<Loader className='animate-spin'/>:"Cash Order"} </Button>
//           </DialogFooter>
//         </DialogContent>
//       </form>
//     </Dialog>
  
//   </>
// }



"use client"
import { z } from "zod"
import React, { useContext, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { checkoutsessionaction } from "@/app/_action/checkoutsession.action"
import { useRouter } from "next/navigation"
import { Cartcontext } from "@/Context/Cartcontext"
import { Loader } from "lucide-react"
import { cashorderaction } from "@/app/_action/cashorder.action"

export default function Checkout({ cartid }: { cartid: string }) {
  const { getcart } = useContext(Cartcontext)
  const router = useRouter()
  const [isloading, setIsloading] = useState(false)
 const checkoutSchema = z.object({
  city: z
    .string()
    .min(2, "City must be at least 2 characters"),

  details: z
    .string()
    .min(5, "Address details must be at least 5 characters"),

  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number")
})
type CheckoutFormValues = z.infer<typeof checkoutSchema>
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      city: "",
      details: "",
      phone: "",
    },
  })

  async function onSubmit(data: CheckoutFormValues) {
    setIsloading(true)

    const response = await checkoutsessionaction(cartid, data)

    if (response.status === "success") {
      window.location.href = response.session.url
    }

    setIsloading(false)
  }

  async function createCashOrder(data: CheckoutFormValues) {
    setIsloading(true)

    // const response = await fetch(
    //   `https://ecommerce.routemisr.com/api/v1/orders/${cartid}`,
    //   {
    //     method: "POST",
    //     headers: {
    //       token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5N2ZhZTYwZDZjZmU0ZDU4NDhjYjRhOCIsIm5hbWUiOiJyYXFhIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NzAwNTk1OTMsImV4cCI6MTc3NzgzNTU5M30.6OHn0zGsc7tBik_mBuoN3hvxpA0VzVU9ez5EF9x8XCM",
    //       "content-type": "application/json",
    //     },
    //     body: JSON.stringify({ shippingAddress: data }),
    //   }
    // )

    // const result = await response.json()
    const result = await cashorderaction(cartid,data)

    if (result.status === "success") {
      router.push("/allorders")
      getcart()
    }

    setIsloading(false)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full bg-black text-white hover:bg-black/80">
          Proceed to Checkout
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add Address</DialogTitle>
          <DialogDescription>
            Add a shipping address for your deliveries.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">

            <div>
              <Label className="mb-5">City</Label>
              <Input {...register("city")} />
              {errors.city && (
                <p className="text-red-500 text-sm">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <Label className="mb-5">Details</Label>
              <Input {...register("details")} />
              {errors.details && (
                <p className="text-red-500 text-sm">
                  {errors.details.message}
                </p>
              )}
            </div>

            <div>
              <Label className="mb-5">Phone</Label>
              <Input {...register("phone")} />
              {errors.phone && (
                <p className="text-red-500 text-sm">
                  {errors.phone.message}
                </p>
              )}
            </div>

          </div>

          <DialogFooter className="mt-6 gap-2">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button disabled={isloading} type="submit">
              {isloading ? (
                <Loader className="animate-spin" />
              ) : (
                "Checkout"
              )}
            </Button>

            <Button
              type="button"
              disabled={isloading}
              onClick={handleSubmit(createCashOrder)}
            >
              {isloading ? (
                <Loader className="animate-spin" />
              ) : (
                "Cash Order"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
