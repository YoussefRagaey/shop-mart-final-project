"use client"
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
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
import { useRouter } from 'next/navigation'
import { verifyresetcodeaction } from '../_action/verifyresetcode.action'

export default function Verifyresetcode() {
    const [resetcode, setResetcode] = useState<string>("")
    const [isloading, setIsloading] = useState(false)
    let router=useRouter()
    async function forgotpass() {
        setIsloading(true)
        let data =await verifyresetcodeaction(resetcode)
        
        if (data.status=="Success") {
          toast.success("Now change Your Password")
          router.push("/resetpassword")
        }else{
          toast("Wrong code or Network Error")
        }
        setIsloading(false)
    }
  return <>
      <Card className="w-full max-w-sm mx-auto my-10">
      <CardHeader>
        <CardTitle>Find Your Account</CardTitle>
        <CardDescription>
         Please enter your reset code that sent to your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e)=>{
            e.preventDefault()
            forgotpass()
        }}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="resetcode">Reset code</Label>
              <Input
            //   ref={resetcode}
            onChange={(e) => setResetcode(e.target.value)}
                id="resetcode"
                type="text"
                placeholder="Enter the reset code"
                required
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button disabled={isloading} className="w-full hover:cursor-pointer" onClick={()=>forgotpass()}>
          {isloading?<Loader className='animate-spin'/>:"Submit"}
        </Button>
      </CardFooter>
    </Card>

  </>
}
