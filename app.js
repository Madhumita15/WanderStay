if(process.env.NODE_ENV != "production"){
  require('dotenv').config()
}



const express = require("express");
const app = express();
const port = 8080;
const mongoose = require('mongoose');
const path = require("path")
var methodOverride = require('method-override')
const ejsMate = require('ejs-mate')
const session = require("express-session")
const MongoStore = require('connect-mongo');
const flash = require("connect-flash")
const passport = require("passport");
const LocalStrategy = require("passport-local")
const User = require("./models/user")

const listing = require("./routes/listing")
const review = require("./routes/review")
const user = require("./routes/user")


app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/public")))
app.use(express.urlencoded({extended: true}))
app.use(methodOverride('_method'))
app.engine('ejs', ejsMate);

main().then((res)=> console.log("connection successful")).catch(err => console.log(err));



async function main() {
  let dbUrl = process.env.ATLASDB_URL;
  await mongoose.connect(dbUrl);

  
}
let dbUrl = process.env.ATLASDB_URL;

const store= MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET
  },
  touchAfter: 24 * 3600

})

store.on("error", function(err) {
  console.log("ERROR in mongo session store", err);
});

const sessionOption = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie:{
    exppires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true

  }
}

app.use(session(sessionOption))
app.use(flash())
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next)=>{
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error")
  res.locals.user = req.user
  next()
})


// app.get("/demouser", async(req, res)=>{
//   let newUser = new User({
//     username: "apnacollege",
//     email: "apnacollege@gmail.com"
//   })
//  let result = await User.register(newUser, "helloworld")
//  res.send(result)
// })


//listing
app.use("/listings", listing)

//review
app.use("/listings/:id/reviews", review)

//user
app.use("/", user)


app.get("/", (req, res)=>{
  res.send("Hi, i am root")
})

app.use((err, req, res, next)=>{
  let {status=500, message="something went wrong"} = err;
  res.render("error.ejs", {message})
})


app.listen(port, (req, res)=>{
    console.log(`listening to port ${port}`)
})