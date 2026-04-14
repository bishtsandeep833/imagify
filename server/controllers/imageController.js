import userModel from "../models/userModel.js"
import formData from 'form-data'
import axios from "axios"

export const generateImage = async( req, res ) => {
    try {
        
        const {userId, prompt} = req.body

        const user = await userModel.findById(userId)

        if(!user || !prompt){
            return res.json({sucess: false, message: 'Missing details'})
        }

        if(user.creditBalance === 0 || userModel.creditBalance < 0){
            return res.json ({sucess: false, message: 'Not enough credits',
                creditBalance: user.creditBalance
            })
        }

        const formData = new FormData()
        formData.append('prompt', prompt)

       const {data} = await axios.post('https://clipdrop-api.co/cleanup/v1', formData,{
            headers: {
                 'x-api-key': process.env.CLIPDROP_API,
            },
            responseType: 'arraybuffer'
        })

        const base64Image = Buffer.from(data, 'binary').toString('base64')
        const resultImage = `data:image/png;base64,${base64Image}`
        
        await userModel.findByIdAndUpdate(user._Id, {
            creditBalance: user.creditBalance - 1
        })
        res.json({sucess: true, message: 'Image generated successfully', 
            creditBalance: user.creditBalance - 1, resultImage
        })


    } catch (error) {
        console.log(error.message)
        res.json({sucess: false, message: error.message})
    }
}