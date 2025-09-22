const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const {connectDB} = require('./config/config');
const authRoutes = require('./Authentication/routes/routes');
const PORT = 3000;
const productRoutes = require('./Product/routes/routes');

app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use('/Product', productRoutes);

connectDB().then(() => {
    console.log('mongoose connected');
    
    app.listen(PORT, () => {
        console.log("server is running on port", PORT);
    });
}).catch((error) => {
    console.log('Data base connection faild', error);
});

