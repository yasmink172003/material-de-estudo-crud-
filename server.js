const fastify = require ('fastify')({logger:true});// importa o fastify 
const jwt = require('@fastify/jwt');//importa o jwt 
const bcrypt = require('bcrypt');/// importa o bcrypt 
const cors = require('@fastify/cors');// importa o cors 
const { pool } = require('./db.js');
const clientes =require('./rotas/clientes.js');


//REGISTROS 
fastify.register(jwt, {secret: 'gdbgdhtdj'});
fastify.register(require('@fastify/cors'), { 
  origin: (origin, cb) => {
    cb(null, true)
    return
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
});

// rotdas
fastify.get('/v1/GetClients', clientes.GetClients(pool));
fastify.post('/v1/PostClients', clientes.PostClients(pool));
fastify.delete("/v1/DeleteClients/:id", clientes.DeleteClients(pool));
fastify.put("/v1/PutClients/:id",clientes.PutClients(pool));


//Servidor
fastify.listen({port: 3000}, ()=>{
    console.log("Servidor rodando na porta 3000")
});