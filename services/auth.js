import jwt from "jsonwebtoken"

// function setUser(id,user){
//     return sessionIdToUserMap.set(id,user);
// }

// function getUser(id){
//     return sessionIdToUserMap.get(id);
// }

function setUser(user){
    const payload={
        _id:user.id,
        email:user.email,
    }
    return jwt.sign(payload,process.env.JWT_SECRET)
}


function getUser(token){
    if(!token)return null;
    try{
       return jwt.verify(token,process.env.JWT_SECRET);
    }
    catch(err){
        return null;
    }
    
}

export {setUser,getUser};
