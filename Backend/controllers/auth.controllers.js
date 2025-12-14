import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../config/token.js";


export const signUp = async (req, res) => {
    try {

        const { firstName, lastName, userName, email, password } = req.body;


        if (!firstName || !lastName || !userName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }


        let existUser = await User.findOne({ email: email });
        if (existUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);


        const user = await User.create({
            firstName,
            lastName,
            userName,
            email,
            password: hashedPassword,
        })

        let token;
        try {
            token = generateToken({ id: user._id });
        } catch (error) {
            return res.status(500).json({ message: "Token generation failed", error: error });
        }


        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })

        return res.status(201).json({
            user: {
                firstName,
                lastName,
                userName,
                email
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Error in SignUp", error: error })
    }
}

export const login = async (req, res) => {
    try {

        const { email, password } = req.body;


        let existUser = await User.findOne({ email: email });
        if (!existUser) {
            return res.status(400).json({ message: "User does not exist" });
        }

        let match = await bcrypt.compare(password, existUser.password);
        if (!match) {
            return res.status(400).json({ message: "Invalid credentials" });
        }


        let token;
        try {
            token = generateToken({ id: existUser._id });
        } catch (error) {
            return res.status(500).json({ message: "Token generation failed", error: error });
        }

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })



        res.status(200).json({
            user: {
                firstName: existUser.firstName,
                lastName: existUser.lastName,
                userName: existUser.userName,
                email: existUser.email
            }
        });



    } catch (error) {
        res.status(500).json({ message: "Error in Login", error: error })
    }

}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({ message: "Logout Successful" })


    } catch (error) {
        res.status(500).json({ message: "Error in Logout", error: error })
    }
}

export const getUserData = async (req, res) => {
    try {
        let userId = req.userId
        if (!userId) {
            return res.status(400).json({ message: "User id is not found" })
        }
        let user = await User.findById(userId)
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        return res.status(200).json({
            user: {
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                email: user.email
            },
            userId: user._id
        });
    } catch (error) {
        return res.status(500).json({ message: "Error in getUserData", error: error })
    }
}

