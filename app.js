const express = require('express');
const app = express();
const port = 3000 || process.env.PORT;




//routers
app.get('/',(req,res) => {
    res.send("<h1>Bem vindo a pagina principal do site</h1>");
})

app.get('/produtos',(req,res) => {
        res.send(
                "<h1>Bem vindo a pagina de produtos!</h1>",
                "<p>lorem ipsum dolor appet</p>"
                
                
            
            
            )
})


app.listen(port,()=> {
    console.log(`Server is running on port: ${port}`)
})