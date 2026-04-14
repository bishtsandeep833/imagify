import {registerUser, loginUser, userCredits} from '../controllers/userController.js'
import express from 'express'
import userAuth from '../middlewares/auth.js'

const userRouter = express.Router()
// localhost:4000/api/user/register
userRouter.post('/register', registerUser)
// localhost:4000/api/user/login
userRouter.post('/login', loginUser)
// localhost:4000/api/user/credits
userRouter.get('/credits', userAuth , userCredits)

export default userRouter


