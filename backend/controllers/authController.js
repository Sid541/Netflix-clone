const User = require("../models/userModel");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
  try {
    const { fullname, email, password, confirmPassword } = req.body;

    // Check empty fields
    if (!fullname || !email || !password || !confirmPassword) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }
    // Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Password do not match",
        success: false,
      });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists with this email",
        success: false,
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      fullname,
      email,
      password: hashedPassword,
    });

    // Save user to MongoDB
    await newUser.save();

    return res.status(201).json({
      message: "User created successfully",
      success: true,
      user: newUser,
    });

  } catch (error) {
  console.error("Register Error:", error);
  return res.status(500).json({
    message: error.message,
    success: false
  });
}
};

exports.login = async(req,res)=>{
    try {
        const{email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Something is missing"
            })
        }
        const user = await User.findOne({email});
        if(!user){
            res.status(404).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
        const isPasswordMatch = await bcrypt.compare(password,user.password);
        if(!isPasswordMatch){
            return res.status(401).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
        const tokenData = {userId:user._id};
    const token = jwt.sign(tokenData,process.env.SECRET_KEY,{expiresIn: '1d'});
        return res.status(200).cookie("token",token,{
            httpOnly: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
        }).json({
            success: true,
            token,
            message: "User login succesfully."
        });
    } catch (error) {
        console.log("Login error",error);
        
    }
}
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    return res.status(200).json({
        success:true,
      message: "Get all Users",
      users: users,
    });

  } catch (error) {
    return res.status(400).json({
      message: "Error in getting user...",
      error: error.message,
    });
  }
};

exports.logout = async(req,res)=>{
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0)
  });

  return res.status(200).json({
    success:true,
    message:"User logged out successfully."
  })
}