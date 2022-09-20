import { User } from '../entities'
import { LoginInfo } from '../entities/login_info'
import { ValidationError } from '../errors'
import { Authenticator } from '../lib/authentication'
import { Hasher } from '../lib/hasher'
import { UserRepository } from '../repositories'
import Constants from '../resources/constants'
import UserType  from "../resources/enum";

export class UserManager {
  private repo: UserRepository
  private hasher: Hasher
  private auth: Authenticator

  constructor(repo: UserRepository, hasher: Hasher, auth: Authenticator) {
    this.repo = repo
    this.hasher = hasher
    this.auth = auth
  }

  public async findByEmail(email: string): Promise<User> {
    return this.repo.findByEmail(email)
  }

  public async findAll(role: string): Promise<User[]> {
    if(role === UserType.superAdmin){
      return this.repo.findAll();
    }
    throw new ValidationError('Unauthorised User')
  }
  public async create(user: User): Promise<User> {
    const hashPassword = await this.hasher.hashPassword(user.password)
    user.password = hashPassword
    return this.repo.insert(user)
  }

  public async login(email: string, password: string): Promise<LoginInfo> {
    const user = await this.repo.findByEmail(email)

    if (await this.hasher.verifyPassword(password, user.password)) {
      return this.auth.authenticate(user)
    }

    throw new ValidationError('Wrong credentials')
  }

  public update(user: User): Promise<User> {
    return this.repo.update(user)
  }

  public updateStatus(userId: number, status: string): Promise<void> {
    return this.repo.updateStatus(userId, status);
  }
  

  public async resetPassword(email: string): Promise<void> {
    const user = await this.repo.findByEmail(email);
    const userRole = user.role;
    let hashPassword = "";
    if(userRole === UserType.admin){
      hashPassword = await this.hasher.hashPassword(Constants.defaultAdminPassword)
    }else if(userRole === UserType.user){
      hashPassword = await this.hasher.hashPassword(Constants.defaultUserPassword)
    }else{
      hashPassword = await this.hasher.hashPassword(Constants.defaultSuperAdminPassword)
    }
    return this.repo.changePassword(email, hashPassword) 
   }
  
  public async changePassword(
    email: string,
    newPassword: string,
    oldPassword: string
  ): Promise<void> {
    const user = await this.repo.findByEmail(email)
    const validPassword = await this.hasher.verifyPassword(
      oldPassword,
      user.password
    )

    if (!validPassword) {
      throw new ValidationError('Old password is not correct')
    }

    const hashPassword = await this.hasher.hashPassword(newPassword)

    return this.repo.changePassword(email, hashPassword)
  }

  public delete(userId: number): Promise<void> {
    return this.repo.delete(userId)
  }
}
