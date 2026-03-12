module.exports = (...roles) => {
    return (req,res,next)=>{
   
    if(!roles.includes(req.user.role)){
    return res.status(403).json({message:"Access denied"})
    }
   
    next()
    }
   }
   
// Example usage later:
// app.delete("/api/users/:id", authMiddleware, roleMiddleware("admin"), controller)  