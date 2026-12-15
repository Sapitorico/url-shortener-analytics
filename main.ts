import express, { json, type Express, type Request, type Response } from 'express';
import router from '@/routes/routes';

const app: Express = express();
const port = 3000;

app.use(json());
app.use('/api', router);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});