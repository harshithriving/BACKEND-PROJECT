
// thisasynchHandler function will take another function which we want to apply effect to.
const asyncHandler = (fn) => async (req , res , next) =>{
    try {
        await fn(req,res,next)
        
    } catch (error) {
        res.status(error.code || 500).json({
            success: false,
            message: error.message
        })  
    }
}



const asyncHandles = (reqHandler) => {
    (req, res , next)=>{
        Promise.resolve(reqHandler(req,res,next)).
        catch((err)=>{next(err)})
    }
}


export {asyncHandler}