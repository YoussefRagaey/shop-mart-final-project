"use server"



export async function verifyresetcodeaction(resetcode:string) {
    let response=await fetch(`${process.env.API_URL}/auth/verifyResetCode`,{
      method:"POST",
      headers:{
        "content-type":"application/json"
    },
     body:JSON.stringify({
        resetCode:resetcode
        })
    })
    let data=await response.json()
    return data
}