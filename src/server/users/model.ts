import { User } from '../../entities'

export interface CreateUser {
  email: string
  password: string
  firstName: string
  lastName: string
  mobile: number
  role: string
}

export class UserModel {
  public id: number
  public email: string
  public password: string
  public mobile: number
  public firstName: string
  public lastName: string
  public role: string
  public qualification: string
  public status: string
  public created: Date
  public updated: Date

  constructor(user: User) {
    this.id = user.id
    this.email = user.email
    this.password = user.password
    this.mobile = user.mobile
    this.firstName = user.firstName
    this.lastName = user.lastName
    this.qualification = user.qualification
    this.role = user.role
    this.status = user.status
    this.created = user.created
    this.updated = user.updated
  }
}
