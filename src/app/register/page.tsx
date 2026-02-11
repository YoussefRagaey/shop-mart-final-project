"use client"
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"
import { Userformi } from "@/interfaces/Userformi"
import { useRouter } from "next/navigation";
import Swal from 'sweetalert2'
import { signupaction } from "../_action/signingup.action";




export default function Register() {
const router = useRouter();
  const [isloading, setIsloading] = useState(false);
  let schema = z
    .object({
      name: z
        .string()
        .min(3, "minimum length is 3")
        .max(12, "maximum length is 12"),
      email: z.string().email("invalid email"),
      password: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "password must start with capital letter and conssist of 8 chars..."
        ),
      rePassword: z.string(),
      phone:z.string().regex(/^(010|011|012|015)[0-9]{8}$/,"must use egyptian phone")
    })
    .refine((obj) => obj.password === obj.rePassword, {
      error: "repassword and password mst be same",
      path: ["rePassword"],
    });

  let form=useForm({
    defaultValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      phone:""
    },resolver:zodResolver(schema),
    mode:"onTouched"
  })


  async function onSubmit(value:Userformi) {

    try {
      setIsloading(true)
    let data=await signupaction(value)
    if(data.message=="success"){
      Swal.fire({
                icon: "success",
                title: data.message,
                text: "created acount successfully",
              }).then(() => {
                setTimeout(() => {
                router.push("/login")
                }, 200);
              });
    }
    } catch (error) {
      setIsloading(true);
            Swal.fire({
              icon: "error",
              title: "Error!",
              text: "Failed to create account",
            });
    }finally {
      setIsloading(false);
    }
  }

  return <>
  <div className='text-center'>
  <h1 className='text-2xl font-semibold ms-2 my-4'>Register now and join US</h1>
    <Card className="w-full sm:max-w-md mx-auto mb-4">
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Name
                  </FieldLabel>
                  <Input
                    {...field}
                    type="text"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ahmed"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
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
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Password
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
                    Confirm Password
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
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Phone
                  </FieldLabel>
                  <Input
                    {...field}
                    type="tel"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="01009000900"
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
  </div>
  </>
}
