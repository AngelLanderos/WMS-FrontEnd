import { User } from "../../shared/Interfaces/user"

export interface Login {
  Employee_ID:Number,
  Password:String
}

export interface LoginResponse {
  message: String,
  Token?:String,
  User:User
}
