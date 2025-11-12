const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from MERN FS25!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});






// const express = require("express")
// const app = express()

// app.listen(5000, ()=>{
//     console.log ("makshiv...")
// })