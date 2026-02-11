"use client"
import {signIn} from "next-auth/react"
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
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";


export default function Login() {
let searchparams=useSearchParams()

const router = useRouter();
  const [isloading, setIsloading] = useState(false);
  let schema = z
    .object({
      email: z.email("invalid email").nonempty("email is required"),
      password: z
        .string().regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "password must start with capital letter and conssist of 8 chars..."
        ).min(3,"min 3").nonempty("password is required")})

    type Formfields=z.infer<typeof schema>

  let form=useForm<Formfields>({
    defaultValues:{
      email:"",
      password:"",
    },resolver:zodResolver(schema),
    mode:"onTouched"
  })


  async function onSubmit(value:Formfields) {
    setIsloading(true)
    let response = await signIn("credentials",{
      email:value.email,
      password:value.password,
      callbackUrl:"/",
      redirect:true
    })
    setIsloading(false)
    // console.log(response);
    console.log(value);
    
  }
  

  return <>
    <div className="flex flex-col justify-center items-center min-h-[75vh]">
      <h1 className="my-3 text-3xl font-bold ms-2">Welcome Back !</h1>
          <Card className="w-sm sm:max-w-md mx-auto mb-4">
            <CardContent>
              <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                {searchparams.get("error")&& <h2 className="text-center text-red-600">{searchparams.get("error")}</h2>}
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
                </FieldGroup>
              </form>
            </CardContent>
                <Link className="mx-auto text-blue-600 hover:underline" href={"/forgotpassword"}>Forget your Password</Link>
            <CardFooter>
              <Field orientation="horizontal">
                <Button type="submit" form="form-rhf-demo" className={`w-full rounded-xl cursor-pointer ${isloading&&"opacity-50"}`} disabled={isloading}>
                  {isloading? <Loader2 className="animate-spin"/>:""}Submit
                </Button>
              </Field>
            </CardFooter>
          </Card>
      <p>If you don't have account, please <Link className="text-blue-600 underline" href={'/register'}>SignUp</Link> Now</p>
    </div>
  </>
}
