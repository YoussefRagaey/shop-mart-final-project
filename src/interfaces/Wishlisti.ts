import { Brand } from "./Brandi"
import { Categoryi } from "./Category"
import { Subcategory } from "./Subcategoryi"

export interface Wishlisti {
  status: string
  count?: number
  message?:string
  data: Daum[]
}

export interface Daum {
  sold: number
  images: string[]
  subcategory: Subcategory[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  availableColors: any[]
  imageCover: string
  category: Categoryi
  brand: Brand
  ratingsAverage: number
  createdAt: string
  updatedAt: string
  __v: number
  id: string
}

