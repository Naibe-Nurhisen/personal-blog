const express = require("express")
const bodyParser = require("body-parser")
const ejs = require("ejs")
var _ = require("lodash");

const homeStartingContent = "lorem";
const aboutContent = "lorem";
const contactContent = "lorem";

const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));


let posts = []

app.get("/", function(req, res){
    res.render("home", {
     StartingContent : homeStartingContent,
     posts : posts})
})

app.get("/about", function(req, res){
    res.render("about", { about : aboutContent})
})

app.get("/contact", function(req, res){
    res.render("contact", { contact : contactContent})
})

app.get("/compose", function(req, res){
   res.render("compose");
})

app.post("/compose", function(req, res){
   const post = {
    title : req.body.postTitle,
    content : req.body.postBody
   };

   posts.push(post)
   res.redirect("/")
})

app.get("/post/:postName", function(req, res){
    const requestedTitle = _.lowerCase(req.params.postName);

    posts.forEach(function(post){
    const sendRequest = _.lowerCase(post.title);

    if( sendRequest === requestedTitle){
        res.render("post", {
            title : post.title,
            content : post.content
        })
    }
    })
})

app.get("/single", function(req, res){
    res.params.postName
})
app.listen(3000, function(req, res) {
    console.log("server is running on port 3000")
}) 
