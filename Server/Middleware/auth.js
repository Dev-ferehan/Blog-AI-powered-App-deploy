import jwt from 'jsonwebtoken'
const auth = async(req,res,next)=>{
    const token=req.headers.authorization;
    try{
 jwt.verify(token,process.env.JWT_SECRETE);
next()
    }catch(error){
        res.json({success:false, message:'Invalid Token'})
    }
}
export default auth