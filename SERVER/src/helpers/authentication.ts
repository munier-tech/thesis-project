import jwt from "jsonwebtoken";


export const generateToken = ( userId : number )  => {
    const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET
    if (!accessTokenSecret) {
        throw new Error("Access token secret is not defined in environment variables")
    }

    const accesstoken = jwt.sign({ userId } , accessTokenSecret , { expiresIn : "15d" })
    return { accesstoken }
}

export const setCookie = ( res : any , accesstoken : string ) => {
    res.cookie("accessToken" , accesstoken , {
        httpOnly : true,
        secure : process.env.NODE_ENV === "production",
        sameSite : "strict",
        maxAge : 15 * 24 * 60 * 60 * 1000 // 15 days
    })
}