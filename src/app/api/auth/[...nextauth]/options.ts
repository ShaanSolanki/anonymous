import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";

export const authOptions: NextAuthOptions = {

    providers: [
  CredentialsProvider({
      id: "credentials",
    name: "credentials",
     credentials: {
      email: { label: "Email", type: "text" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials:any) : Promise<any>{
      await dbConnect();
      try{ 





        const user = await UserModel.findOne({ 
            $or:[
                {email: credentials.identifier},
                {username: credentials.identifier}
            ]






        });


        if (!user) {
          throw new Error("User not found");
        }


        if (!user.isVerified) {
          throw new Error("User not verified");
        }

       const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);

        if (isPasswordCorrect){
          return user;
        }else{
            throw new Error("Invalid password");
        }

      }catch(err: any){
          console.error("Error authorizing user:", err);
          throw new Error("Authorization failed");
        }

    //   const user = await UserModel.findOne({ email: credentials.username });
    //   if (!user) {
    //     throw new Error("User not found");
    //   }

    //   const isValid = await bcrypt.compare(credentials.password, user.password);
    //   if (!isValid) {
    //     throw new Error("Invalid password");
    //   }

    //   return user;
    }
   })
  ],
  callbacks:{
     async session({ session, token }) {

        if (token) {
          session.user.id = token.id;
          session.user.isVerified = token.isVerified;
          session.user.isAcceptingMessage = token.isAcceptingMessage;
          session.user.username = token.username;
        }

      return session
    },
    async jwt({ token, user }) {
        if (user) {
          token.id = user._id?.toString();
          token.isVerified = user.isVerified;
          token.isAcceptingMessage = user.isAcceptingMessage;
          token.username = user.username;
        }
      return token
    }
  },

  pages: {
    signIn: "/sign-in",
  },
  
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,

}