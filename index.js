const express =  require("express");
const app = express();
const port = 8080;
const path =require("path");
const { v4: uuidv4 } = require("uuid");
var methodOverride = require('method-override');

app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts =[
     {
        id: uuidv4(),
        username: "Rahul Sharma",
        content: "I started learning web development six months ago with absolutely no coding background. Initially HTML and CSS seemed easy, but when I reached JavaScript, I struggled a lot with concepts like functions, arrays, loops, and asynchronous programming. There were days when I felt like giving up because nothing seemed to work. However, by consistently building small projects and practicing every day, I slowly gained confidence. Today I can create responsive websites and work with APIs."
    },
    {
        id: uuidv4(),
        username: "Priya Verma",
        content: "One of the biggest mistakes students make while preparing for competitive exams is focusing only on studying and completely ignoring their physical and mental health. During my preparation journey, I realized that maintaining a proper sleep schedule, exercising regularly, and taking short breaks improved my concentration significantly."
    },
    {
        id: uuidv4(),
        username: "Aman Gupta",
        content: "Technology is evolving at an incredible pace, and artificial intelligence is becoming a part of almost every industry. While many people fear that AI will replace jobs, I believe it will create new opportunities for those who are willing to learn and adapt."
    },
    {
        id: uuidv4(),
        username: "Sneha Kulkarni",
        content: "Reading books has had a tremendous impact on my personal growth over the years. Books allow us to learn from the experiences of successful people without having to make the same mistakes ourselves. Whether it is self-improvement, finance, psychology, or fiction, every book teaches something valuable."
    }
]

app.get("/posts", (req,res) => {
    res.render("index.ejs",{posts});
});

app.get("/posts/new", (req,res) => {
    res.render("new.ejs");
});

app.post("/posts", (req,res) => {
    let {username,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
});

app.get("/posts/:id", (req,res) => {
    let {id} = req.params;
    console.log(id);
    let post = posts.find(p => p.id === id);
    res.render("show.ejs",{post});
});

app.patch("/posts/:id",(req,res) =>{
    let {id} = req.params;
    let newcontent = req.body.content;
    let post = posts.find(p => p.id === id);
    post.content = newcontent;
    console.log(post);
    res.redirect("/posts");

});

app.get("/posts/:id/edit", (req,res) => {
    let {id} = req.params;
    let post = posts.find(p => p.id === id);
    res.render("edit.ejs")
    
});

app.delete("/posts/:id/", (req,res) => {
    let {id} = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect("/posts");

});



 app.listen(port, () =>{
    console.log("port is listening :8080");
 });