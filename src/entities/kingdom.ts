export interface Kingdom {
  id?: number
  name: string
  images: any
  status: string
  description: string
  created: Date
  updated: Date
  updated_by: number
  super_kingdom: number
}