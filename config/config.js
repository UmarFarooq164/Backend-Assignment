const mongoose = require('mongoose');



async function connectDB(){
  await mongoose.connect(URI);

}

module.exports = {
    connectDB,
}
