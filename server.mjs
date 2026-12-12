import express from 'express';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const app=express();app.use(express.json({limit:'8kb'}));
// Permitir que el frontend (otro origen) consuma la API.
app.use((req,res,next)=>{res.set('Access-Control-Allow-Origin','*');res.set('Access-Control-Allow-Methods','GET,POST,OPTIONS');res.set('Access-Control-Allow-Headers','Content-Type');if(req.method==='OPTIONS')return res.sendStatus(204);next()});
app.get('/api/health',(_,res)=>res.json({status:'ok'}));
app.post('/api/results',async(req,res)=>{const {score,mission}=req.body;if(!Number.isInteger(score)||score<0||score>2000||mission!==5)return res.status(400).json({error:'Resultado inválido'});await mkdir('data',{recursive:true});let rows=[];try{rows=JSON.parse(await readFile('data/results.json','utf8'))}catch{}rows.push({score,mission,date:new Date().toISOString()});await writeFile('data/results.json',JSON.stringify(rows.slice(-100)));res.json({saved:true})});
const port=Number(process.env.PORT)||3000;app.listen(port,()=>console.log(`ATOM backend disponible en http://localhost:${port}`));

