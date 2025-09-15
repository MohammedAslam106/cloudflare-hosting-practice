import express from 'express';
import cors from 'cors'

const app = express()

app.use(express.json());

// app.use(cors())


app.get('/',(req,res)=>{
    res.send('<h1>Hello World From Server</h1>')
})


app.listen(4500,()=>{
    console.log('Listening on port 4500');
})

