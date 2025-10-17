const express = require('express');
const dotenv = require('dotenv/config');
const { userRouter } = require('./routes/userRouter');
const { productRouter } = require('./routes/productRouter');
const { orderRouter } = require('./routes/orderRouter');

const app = express();
const Port = process.env.PORT;

app.use(express.json());


app.use('/user', userRouter);
app.use('/product', productRouter);
app.use('/order', orderRouter);

app.get('/', (req, res) => {
  res.send('hello world');
});




app.listen(Port, () => {
  console.log(`the api is running in the http://localhost:${Port}`);
});

