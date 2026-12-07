const express = require("express");
const app = express();
const port= process.env.PORT || 3000;

console.log("I AM IN SERVER");

app.use(express.static("frontend"));
app.use(express.json());
const users =[
    {
        "id":1,
        "name":"john Doe",
        "image":"img1.png",
        "gender":"male"
    },

    {
        "id":2,
        "name":"jane",
        "image":"img2.png",
        "gender":"female"
    },
]
var newId=3;

app.get("/api/users",function(req,res){
    if(users.length == 0){
        res.status(200).json({
            "message":"0 user found"
        })
    }
    res.status(200).json(users);
});
app.get("/api/users/randomuser",function(req,res){

    //get random value bte 0 and users length -1
    const randomIndex=Math.floor(Math.random()*users.length);
    return res.status(200).json(users[randomIndex]);
   })
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id)
    var index= findIndex(id);
    if(index == -1){
        return res.status(400).json({"message":"0 user found"});
    }
   return  res.status(200).json(users[index]);
})

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id== id){
            return i;
        }
    }
    return -1;
}

app.post("/api/users",function(req,res){
    if(!req.body.name)
    {
       return res.status(400).json({"message":"name is required"})
    }

     if(!req.body.gender)
    {
      return  res.status(400).json({"message":"gender is required"})
    }

     if(!req.body.image)
    {
       return res.status(400).json({"message":"image is required"})
    }
    
    const newUser ={
        "id": newId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"user created successfully",
        newUser
    })

});

app.patch("/api/users/:id", function(req,res){
    var id=Number(req.params.id);
    var index= findIndex(id);
    if(index == -1){
        return res.status(404).json({"message":"user not found"});
    }
    if (req.body.name) {
    users [index].name = req.body.name;
    }
    if(req.body.gender){
    users [index].gender = req.body.gender;
    }
    if (req.body. image) {
    users [index].image = req.body.image;
     }
        return res.status(200). json({"message":"User updated succesfully", "updateuser":users[index]})
    })
    app.delete("/api/users/:id",function(req,res){
        var id=Number(req.params.id);
    var index= findIndex(id);
    if(index == -1){
        return res.status(404).json({"message":"user not found"});
    }
    const deleteUser=users[index];
    users.splice(index,1);
    return res.status(200).json({
        "message":"User deleted successfully",
        deleteUser
    })
   });
   
    app.listen(port, function(){
    console.log("Server is running on port: http://localhost:" + port);
    });