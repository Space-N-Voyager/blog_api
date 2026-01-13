import express from 'express';
import cors from 'cors';

import loginRouter from './routes/loginRouter.js';
import postsRouter from './routes/postsRouter.js';
import commentsRouter from './routes/commentsRouter.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/login', loginRouter);
app.use('/posts', postsRouter);
app.use('/', commentsRouter);

app.listen(3000, () => console.log("Running on port 3000"));

