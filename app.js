let express=require('express');
let bodyparser=require('body-parser');//bp is a middleware.......... app.use  we write to use body-parser
let app=express();
let path=require('path');
app.set('view engine','ejs');//parth+views folder
app.set('views',path.join(__dirname,'views'));


app.listen(3000,(req,res)=>{
    console.log("app listen at port 3000");
});
app.get("/register",(req,res)=>{
    res.render('index');
})


//create array...map k through how we itterate
// let todo=[
//     "coding",
//     "reading books",
//     "go to market"
// ]

// app.listen(3000,()=>{
//     console.log("app listen at port 3000");
// });
// app.get("/todo",(req,res)=>{
//     res.render('index',{obj : todo});
// })

//query corrupts -> after q occurs

// let todo = [
//     "coding",
//     "reading books",
//     "go to market"
// ];
app.use(bodyparser.urlencoded({extended:true}));//limit:5kb

// app.get("/register", (req, res) => {
//     res.render('register');
// });


app.post("/register", (req, res) => {//route post method k
    console.log(req.body);//req.body m ayegi uname and uage ki value ayegi 
    res.render("user registered successfully...");
});


// app.set('view engine', 'ejs'); // make sure you installed ejs

// app.listen(3000, () => {
//     console.log("App listening at port 3000");
// });

// app.get("/todos", (req, res) => {
//     res.render('index1', {todo});
// });


