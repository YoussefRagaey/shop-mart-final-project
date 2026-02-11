"use client"
import { useRef, useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader } from 'lucide-react'
import toast from 'react-hot-toast'
import { forgotpasswordaction } from '../_action/forgotpassword.action'
import { useRouter } from 'next/navigation'

export default function Forgotpassword() {
    const email = useRef<null|HTMLInputElement>(null)
    const [isloading, setIsloading] = useState(false)
    let router=useRouter()
    async function forgotpass() {
        console.log(email.current?.value);
        setIsloading(true)
        let data=await forgotpasswordaction(email.current?.value!)
        if (data.statusMsg=="success") {
          toast.success(data.message)
          router.push("/verifyresetcode")
        }else{
          toast(data.message)
        }
        setIsloading(false)
        
    }
  return <>
      <Card className="w-full max-w-sm mx-auto my-10">
      <CardHeader>
        <CardTitle>Find Your Account</CardTitle>
        <CardDescription>
         Please enter your email address to search for your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e)=>{
            e.preventDefault()
            forgotpass()
        }}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
              ref={email}
                id="email"
                type="email"
                placeholder="Email address"
                required
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button disabled={isloading} className="w-full hover:cursor-pointer" onClick={()=>forgotpass()}>
          {isloading?<Loader className='animate-spin'/>:"Search"}
        </Button>
      </CardFooter>
    </Card>

  </>
}
