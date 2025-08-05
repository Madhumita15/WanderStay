//signup route

const User = require("../models/user");

module.exports.getSignup = (req, res)=>{
    res.render("users/signup.ejs")
}

//post signup route

module.exports.postSignup = async(req, res, next)=>{
    try {
        let {username, email, password} = req.body
        let newUser = new User({username, email});
        const registeredUser = await User.register(newUser, password)
        req.login(registeredUser, (error)=>{
            if(error){
                return next(error)
            }
            req.flash("success", "welcome to WanderStay")
            res.redirect("/listings")
        })  
    } catch (error) {
        req.flash("error", error.message)
        res.redirect("/signup")
        
    }
    

}

//get login route

module.exports.getLogin = (req, res)=>{
    res.render("users/login.ejs")

}
//post login route
module.exports.postLogin = async(req, res)=>{
    req.flash("success", "Welcome back to WanderStay!")
    let redirectUrl = res.locals.redirectUrl || "/listings"
    res.redirect(redirectUrl)

}

module.exports.logout = (req, res, next)=>{
    req.logOut((error)=>{
       if(error){
        return next(error)
       }
       req.flash("success", "You are logged out")
       res.redirect("/listings")
    })
    
    

}
