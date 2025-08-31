import {z} from 'zod'

const signUpSchema = z.object({
    username: z.string().min(2).max(100),
    email: z.string().email(),
    password: z.string().min(8).max(100),
   
});

export default signUpSchema;
