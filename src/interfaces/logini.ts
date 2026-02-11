export interface Succesloginresponse {
  message: string
  user: Userresponse
  token: string
}

export interface Userresponse {
  name: string
  email: string
  role: string
}

export interface Failloginresponse {
  statusMsg: string
  message: string
}
