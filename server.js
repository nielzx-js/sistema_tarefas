const pool=require('./database')
const express = require('express');
const app = express();
const path = require('path');
require('dotenv').config();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const port = process.env.PORT
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')));


app.get('/',(req,res)=>{
    res.render('index')
})

app.post('/login', async(req,res)=>{
    const {email,senha} = req.body;
    const query=`
    SELECT * FROM usuarios WHERE email = $1 and senha = $2
    `
    const result = await pool.query(query,[email,senha])
    if (result.rowCount>0){
        res.send(`
            <script>
            alert("registro feito com sucesso. A pag inicial eu faço dps tmj")
            window.location.href='/'
            </script>
            `)
    }
    else{
        res.send(`
            <script>    
            alert("Email ou senha incorreto.")
            window.location.href='/'
            </script>
            `)
    }
})



app.get('/register',(req,res)=>{
    res.render('register')
})

app.post('/register',async(req,res)=>{
    const email = req.body.email
    const query1=`
    SELECT * FROM usuarios WHERE email =$1
    `
    const result=await pool.query(query1,[email])
    if(result.rowCount>0){
        res.send(`
            <script>
            alert("Esse email já possui uma conta cadastrada")
            window.location.href='/register'
            </script>
            `)
    }else{
        const {senha1,senha2}=req.body
        if(senha1===senha2){
            const senha=senha1
            const email=req.body.email;
            const query2=`
            INSERT INTO usuarios(email,senha)
            VALUES($1,$2)
            `
            const result1=await pool.query(query2,[email,senha])
            if(result1.rowCount>0){
                res.send(`
                    <script>
                    alert("conta criada com sucesso!")
                    window.location.href='/'
                    </script>
                    `)
            }
            else{
                res.send(`
                    <script>
                    alert("não foi possível criar uma conta")
                    window.location.href='/register'
                    </script> 
                    `)
            }
        }
        else{
            res.send(`
                <script>
                alert("as senhas não coincidem")
                window.location.href='/register'
                </script>
                `)
        }
    }
})


app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})