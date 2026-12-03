const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.use('/login',(req,res) => {
  res.send({
    token: 'password'
  });
});

app.get("/:universalURL", (req, res) => {
  res.send("404 URL NOT FOUND");
});

app.listen(8080, () => console.log('API is running on local'));
