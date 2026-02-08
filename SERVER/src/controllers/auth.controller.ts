import { prisma } from "../lib/prisma"
import { IcreateUser } from "../types/user"
import { Request , Response } from "express"
import bcrypt from "bcryptjs"
import { generateToken, setCookie } from "../helpers/authentication"

export const signUp = async (req : Request ,  res : Response ) => {

   try {

      const data : IcreateUser = req.body

      // validating user table fields

      if (!data.email || !data.password || !data.username || !data.confirmPassword) {
         return res.status(400).json({ message : "all feilds must be completed" })
      }

        // check if the user is already existed

      const existingUser = await prisma.user.findFirst({ 
         where : {
            email : data.email
         }
       })

       if (existingUser) {
         return res.status(400).json({ message : "user is already existed" })
       }
      // checking if the password and confirmpassword match
      if (data.password !== data.confirmPassword) {
         return res.status(400).json( { message : "password and confirmpassword must match" } )
      }

      // check if the password is reached its maximum length

      if (data.password.length < 8) {
         return res.status(400).json({ message : "password must be atleast 8 characters long" })
      }

    


      //  hashing password


      const hashedPassword = await bcrypt.hash(data.password, 10)

       const createUser = await prisma.user.create({ 
         data: {
            username : data.username,
            email : data.email,
            password : hashedPassword
         }
        })
        

        const {accesstoken} = generateToken(createUser.id)
        setCookie(res, accesstoken)

        const { password , ...safeUser } = createUser

        return res.status(201).json({ message : "user has been successfully createdd" , user : safeUser })
        
      
   } catch (error) {

      console.error(error)
      return res.status(500).json({ message : "server error has occured" , error })
      
   }

}
