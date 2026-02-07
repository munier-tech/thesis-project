import express from "express"
import dotenv from "dotenv"
import AuthRouter from "../src/routes/auth.route"
const app = express()
dotenv.config()

const port = process.env.PORT 


app.use(express.json())

app.use("/api/auth" , AuthRouter)



app.listen(port , () => {
    console.log("server is running on port :" , port)
})
