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
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Userformi } from '@/interfaces/Userformi'
import { resetpasswordaction } from '../_action/resetpassword.action'
import { resetpassi } from '@/interfaces/resetpassi'

export default function Resetpassword() {
    const [isloading, setIsloading] = useState(false)
    let router=useRouter()

  let schema = z
    .object({
      email: z.string().email("invalid email"),
      newPassword: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "password must start with capital letter and conssist of 8 chars..."
        ),
    })


  let form=useForm({
    defaultValues:{
      email:"",
      newPassword:"",
    },resolver:zodResolver(schema),
    mode:"onTouched"
  })




    async function resetpass(value:resetpassi) {
            setIsloading(true)
        
        let data=await resetpasswordaction(value)
        if (data.token) {
          toast.success("Changed password successfuly")
          router.push("/login")
        }else{
          toast.error("Failed to change password")
        }
        setIsloading(false)
    }


  return <>



    <Card className="w-full sm:max-w-md mx-auto mb-4">
      <CardHeader>
        <CardTitle>Find Your Account</CardTitle>
        <CardDescription>
         Please enter your email address and your new password.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(resetpass)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    type="email"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ahmed@gmail.com..."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    New Password
                  </FieldLabel>
                  <Input
                    {...field}
                    type="password"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ahmed@123"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="submit" form="form-rhf-demo" className={`w-full cursor-pointer ${isloading&&"opacity-50"}`} disabled={isloading}>
            {isloading? <Loader2 className="animate-spin"/>:""}Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>


  </>
}
