const express = require('express');
const app = express();
const PORT = 5000;
const mongoose = require('mongoose');
const cors = require('cors');

app.use(cors());
//middlewareto parse json data
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/test').then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

//user schema
const userschema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    timeseries: true
});
const User = mongoose.model('User', userschema);

// createuser
app.post('/createuser', async (req, res) => {
    try {
        const bodyData = req.body;
        const user = new User(bodyData);
        const userData =await user.save();
        res.send(userData);
    } catch (error) {
    res.send("Error creating user");
}

});

//read all data
app.get('/readuser', async (req, res) => {
    try {
        const userData = await User.find();
        res.send(userData);
    } catch (error) {
        res.send("Error reading users");
    }
});
// read single user by id
app.get('/read/:id', async (req, res) => {
     try{
        const id = req.params.id;
        const userData = await User.findById({ _id: id });
        res.send(userData);

     }catch(error){
        res.send("Error reading user");
     }
});
//update user by id
app.put('/updateuser/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const bodyData = req.body;
        const userData = await User.findByIdAndUpdate({ _id: id }, bodyData, { new: true });
        res.send(userData);
    } catch (error) {
        res.send("Error updating user");
    }
});

//delete user by id
app.delete('/deleteuser/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const userData = await User.findByIdAndDelete({ _id: id });
        res.send(userData);
    } catch (error) {
        res.send("Error deleting user");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
