// import express from 'express';
// import students from "./routes/student.js"
// //import teachers from "./routes/teacher.js"

// const app = express();

// //app.use("/students", students);
// //app.use("/teachers", teachers); 

// // app.get("/product/order/:day/:month/:year", (req, res) => {
// //     const {day, month, year} = req.params;

// //     res.send(`product was ordered on  : ${day}/${month}/${year}`);
// // });

// //app.use("/students",students);


// // const cb1 = (req, res, next) => {
// //     console.log("First Callback");
// //     next();
// // };
// // const cb2 = (req, res, next) => {
// //     console.log("Second Callback");
// //     next();
// // };
// // app.get("/creative", [cb1, cb2], (req, res, next) => {
// //     console.log("Third Callback");
// //     next();
// // },
// // (req, res, next) => {
// //     console.log("Fourth Callback");
// //     res.send("Crazyness");
// // }




// // );
// // Refactor the code
// // app
// // .route("/student")
// // .get((req, res) => res.send("All Student"))
// // .post((req, res) => res.send("Add new Student"))
// // .put((req,res) => res.send("Update Student"))
// // .delete((req, res) => res.send("Delete Student"))

// // Query String
// app.get("/products", (req, res) => {
//     const {category, id} = req.query;
//     res.send(`product Category: ${category} & product ID: ${id}`);
// })

// app.listen(8080, () => console.log("Server Up 8080"));



//{{{{  Serving static files in Express

 import express from "express";

 import path from 'path';

 const app = express();

 app.use(express.static('./public'));

 app.get('/', (req, res) => {
    res.sendFile(path.join(process.cwd(), "./public/index.html"));
});

app.listen(8080, () => console.log("Server up! 8080"));



//}}}}