const express =require('express');
   
// const start =require('./extraction')
const start =require('./newextraction')

const app = express();




app.listen(3000, () => console.log('🚀 Signaling server running on http://localhost:3000'));
