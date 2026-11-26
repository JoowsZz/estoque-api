import dotenv from 'dotenv';

dotenv.config();

import db from './src/database/database.js'
import {loggerMiddleware} from './src/middleware/index.js'
import express from 'express';

const app = express();
const port = 3000; 

//middleware to formatar o body para json
app.use(express.json());
//para formatar os dados do formulario
app.use(express.urlencoded({ extend: true}));

app.use(loggerMiddleware)

app.get('/', function (req,res){
    res.status(200).json({
        "status": "OK",
        "codigo": 200,
        "mensagem": `Bem Vindo`
    })
});

app.post('/produtos',(req,res) => {
    let produto = req.body

    //res.send('o produto foi criado! Nome: ${produto.nome}, Valor: ${produto.valor} ')
    res.status(200).json({
        "status": "Criado",
        "codigo": 200,
        "mensagem": `O produto${id} foi criado! Nome: ${produto.nome}, Valor ${produto.preco}`
    })
})

app.put ('/produtos/:id',(req,res) => {
    let id = req.params.id
    res.send(` O produto ${id} foi alterado!`)
})

app.delete('/produtos/:id',(req,res) => {
    let id = req.params.id
    res.status(200).json({
        "status": "Deletado",
        "codigo": 200,
        "mensagem": `O  produto ${id} foi removido`
    })})


    app.get('/usuarios', (req,res) => {

        db('usuarios').select('*')
        .then((usuarios)) => {

        })
        .catch()

        res.status(200).json({
            "status":"OK",
            "codigo":200,
            "mensagem": `Listas de usuários`
        })
    })

app.listen(port, function(){
    console.log('Servidor rodando na porta'  + port)
})