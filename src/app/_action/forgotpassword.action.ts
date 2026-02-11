"use server"



export async function forgotpasswordaction(email:string) {
    let response=await fetch(`${process.env.API_URL}/auth/forgotPasswords`,{
      method:"POST",
      headers:{
        "content-type":"application/json"
    },
     body:JSON.stringify({
        email:email
        })
    })
    let data=await response.json()
    return data
}