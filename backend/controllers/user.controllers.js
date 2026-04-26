import {User} from "../models/user.model.js"

// Add a user

async function addNewUser(req,res){
    try {

        const user = await User.create(req.body)
        return res.json({
            success:true,
            msg:"Saved user successfully",
            data:user
        })
    } catch (error) {
       return res.json({
            success:false,
            msg:error
        })
    }
}


// Get or read all users
async function getAllUsers(req, res) {
    try {
        const users= await User.find()
        return res.json(users)
    } catch (error) {
        return res.json({
            success:false,
            msg:error
        })
    }
}

export {addNewUser, getAllUsers}