import express from "express";

  const app=express();
 // app.get('/',(req,res)=>{
 //      res.send("server is ready"); 
 // });

app.get('/api/jokes',(req,res)=>{
     const jokes=[
        {
        id:1,
        title:'A Joke',
        content:"this a joke"
     },
     {
        id:2,
        title:'another joke',
        content:'this is another joke'
     },
     {
        id:3,
        title:'another 2 joke',
        content:'this is 3rd joke'
     }
    ];
    res.send(jokes);
     
}) ;

const port=process.env.PORT || 3000;

app.listen(port,()=>{
     console.log(`Server run at http://localhost:${port}`);
});