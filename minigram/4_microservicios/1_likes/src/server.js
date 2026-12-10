import express from 'express';
import likesRouter from './routers/likes.router.js';
import cors from 'cors';

const app = express()
const port = 3000

app.set('view engine', 'ejs');
app.set('views',  'src/views');

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cors());

app.use('/like', likesRouter);


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})