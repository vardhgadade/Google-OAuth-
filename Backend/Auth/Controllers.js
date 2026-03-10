import express from "express";
import dotenv from "dotenv"
import axios from "axios";
import jwt from "jsonwebtoken"


export const googleAuth=async(req,res)=>{
    const { code } = req.body || {};
    
    if(!code){
        return res.status(400).json({ error: "Authorization code is required" });
    }

    try{
        const tokenresponse= await axios.post("https://oauth2.googleapis.com/token",{
            code,
            client_id:process.env.GOOGLE_CLIENT_ID,
            client_secret:process.env.GOOGLE_CLIENT_SECRET,
            redirect_uri:process.env.GOOGLE_REDIRECT_URI,
            grant_type:"authorization_code"

        })

        const accessToken= tokenresponse.data.access_token

        const userInfo= await axios.get("https://www.googleapis.com/oauth2/v2/userinfo",
            {
                headers:{
                    Authorization: `Bearer ${accessToken}`

                }
            }
        )

        const user= userInfo.data
        const token= jwt.sign(
            {
                email:user.email,
                name:user.name
            },
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )

        res.json({
            token,user
        })

    }catch(err){
        console.error("Google OAuth error:", err.response?.data || err.message)
        res.status(500).json({ error: "Google login failed", details: err.response?.data || err.message })

    }
}

export const googleCallback= async(req,res)=>{
    const { code } = req.query;

    if(!code){
        return res.status(400).json({error:"Authorization code is required"});
    }

    try{
        const tokenResponse= await axios.post("https://oauth2.googleapis.com/token",{
            code,
            client_id:process.env.GOOGLE_CLIENT_ID,
            client_secret:process.env.GOOGLE_CLIENT_SECRET,
            redirect_uri:process.env.GOOGLE_REDIRECT_URI,
            grant_type:"authorization_code"
        })

        const accessToken= tokenResponse.data.access_token

        const userInfo= await axios.get("https://www.googleapis.com/oauth2/v2/userinfo",{
            headers:{
                Authorization:`Bearer ${accessToken}`
            }
        })

        const user= userInfo.data;

        const token= jwt.sign({
            email:user.email,
            name:user.name
        },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )

    res.json({token,user})

     // Option 2: Redirect to frontend with token (uncomment if needed)
    // res.redirect(`http://localhost:5173/?token=${token}`);

    }catch(err){
               console.error("Google OAuth error:", err.response?.data || err.message);
    res.status(500).json({ error: "Google login failed", details: err.response?.data || err.message });
    }
}


export const login = (req, res) => {
    res.json({
        message: "Login successful"
    });
};

export const signup = (req, res) => {
    res.json({
        message: "Signup successful"
    });
};

export const userProfile = (req, res) => {
    res.json({
        user: "Vardhman",
        email: "test@gmail.com"
    });
};

