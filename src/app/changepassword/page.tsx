"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import z from 'zod'
import { changepasswordaction } from '../_action/changepassword.action'
import toast from 'react-hot-toast'
import { Changepass } from '@/interfaces/changeuseroassi'

export default function Changepassword() {
        const [isloading, setIsloading] = useState(false)
    let router=useRouter()
      let schema = z
        .object({
          currentPassword: z
            .string()
            .regex(
              /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
              "password must start with capital letter and conssist of 8 chars..."
            ),
          password: z
            .string()
            .regex(
              /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
              "password must start with capital letter and conssist of 8 chars..."
            ),
           rePassword: z.string(),
         
        })
        .refine((obj) => obj.password === obj.rePassword, {
      error: "repassword and password mst be same",
      path: ["rePassword"],
    });
    
      let form=useForm({
        defaultValues:{
          currentPassword:"",
          password:"",
          rePassword:"",
        },resolver:zodResolver(schema),
        mode:"onTouched"
      })
    
async function changepass(value:Changepass) {
                setIsloading(true)
            
            let data=await changepasswordaction(value)
            if (data.message=="success") {
           toast.success("Changed password successfuly")
              router.push("/")
              setIsloading(false)
            }else{
              toast.error("Failed to change password re enter current and new password")
              setIsloading(false)
          
            }

}

  return <>
      <Card className="w-full sm:max-w-md mx-auto my-4">
      <CardHeader>
        <CardTitle>Find Your Account</CardTitle>
        <CardDescription>
         Please enter your email address and your new password.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(changepass)}>
          <FieldGroup>
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Current Password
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
            <Controller
              name="password"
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
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    New rePassword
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
