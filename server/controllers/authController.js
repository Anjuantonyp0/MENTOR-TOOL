import { JsonWebTokenError } from 'jsonwebtoken';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

const login = async (req, res) => {
    try{
        const {email,password} = req.body;
        const User = await User.findOne({email})
        if(!User){
            res.status(404).json({success: false, error: "User not found"})
        }
        const isMatch = await bcrypt.compare(password, User.password);
        if(!isMatch){
            res.status(404).json({success: false, error: "Invalid credentials"})
        }

        const token = jwt.sign(
            {_id, role: User.role},
        process.env.JWT_KEY,
        {expiresIn: '10d'}
        )
    res.status(200)
    .json({success: true,
         token,
         user: {_id:user._id,name:user.name,role:user.role},
        })
    }catch(error){
        console.log(error.message)
    }

}

export { Login}