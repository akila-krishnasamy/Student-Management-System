const express = require('express');
const connectDB = require('./connection/connect');
const app = express();
const cookieParser = require('cookie-parser');
const cors = require('cors');
app.use(cookieParser());
// enable CORS for the frontend dev server
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
const mongoose = require('mongoose');
app.use(express.json({
  verify: (req, res, buf, encoding) => {
    req.rawBody = buf ? buf.toString(encoding || 'utf8') : '';
  }
}));
const studentRoute = require('./Routes/studentRoute');
app.use('/student', studentRoute);
const courseRoute = require('./Routes/CourseRotes');
app.use('/course', courseRoute);
const adminRoute = require('./Routes/AdminRoutes');
app.use('/admin', adminRoute);

// JSON parse error handler — logs raw invalid payload and returns a clear 400
app.use((err, req, res, next) => {
  if (err && (err instanceof SyntaxError || err.type === 'entity.parse.failed') && err.status === 400 && 'body' in err) {
    console.error('Invalid JSON received:', err.message);
    console.error('Raw body:', req.rawBody);
    return res.status(400).json({ error: 'Invalid JSON', message: err.message });
  }
  next(err);
});

connectDB().then(() => {
    app.listen(5555, () => {
        console.log("http://localhost:5555");
    })
})

// const student = [{
//     id: 1,
//     name: "Durga",
//     email: "durgas.23cse@kongu.edu",
//     dept: "CSE"
// }, {
//     id: 2,
//     name: "Akila",
//     email: "akilak.23cse@kongu.edu",
//     dept: "CSE"
// }, {
//     id: 3,
//     name: "Kathir",
//     email: "kathirk.23it@kongu.edu",
//     dept: "IT"
// }]

// // app.use('/',(req,res)=>{
// //     res.send("Welcome to exoress js"); 
// // })
// function checkname(req, res, next) {
//     if (true) {
//         next();
//     } else {
//         throw new Error("name is missing");
//     }
// }
// app.get('/student', (req, res) => {
//     res.send(student);
// }) app.get('/get', (req, res) => {
//     res.send("Get method"); // only one respond can be written for one route
//     console.log("Get method");
// })

// app.post('/add', (req, res) => {
//     const { id, name, email, dept } = req.body;
//     const newStudent = { id, name, email, dept };
//     student.push(newStudent);
//     //res.send(newStudent+"added successfully");
//     res.send(student);
// });

// app.put('/replace/:id', (req, res) => {
//     const { id } = req.params;
//     const { name } = req.body;
//     const index = student.findIndex((items) => {
//         return items.id == id;
//     })
//     student[index] = { name };
//     res.send(student);
// }) app.delete('/delete/:id', (req, res) => {
//     const { id } = req.params;
//     const deleted = student.filter((items) => {
//         return items.id != id;
//     })
//     res.send(deleted);
// })

// app.use('/', (req, res) => {
//     res.send("Welcome to exoress js");
// })

// app.listen(5555, () => {
//     console.log("http://localhost:5555");
// })