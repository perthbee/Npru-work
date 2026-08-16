const express = require("express");
const app = express();
const port = 3000;
//----------------------------------------------
// games
const games = [
    {"id": "1", "name": "Catan", "price": 1200},
    {"id": "2", "name": "Carcassonne", "price": 950},
    {"id": "3", "name": "Splendor", "price": 850},
    {"id": "4", "name": "Ticket to Ride", "price": 1500},
    {"id": "5", "name": "Codenames", "price": 700}
];
//----------------------------------------------
// Homework 1
app.get('/',(req,res)=>{
    res.send("Welcome to Board Game Shop");
});
//----------------------------------------------
// Homework 2
app.get('/games',(req,res)=>{
    res.json(games);
});
//----------------------------------------------
// Homework 3
app.get('/games/:id',(req,res)=>{
    const gameId = req.params.id;
    const game = games.find(g => g.id === gameId);
    res.json(game);
});
//----------------------------------------------
// Homework 4
app.get('/price',(req,res)=>{
    const quantity = req.query.quantity;
    const price = req.query.price;
    const result = quantity * price;
    res.json(result);
});
//----------------------------------------------
// Homework 5
app.get('/discount',(req,res)=>{
    const total = req.query.total;
    if (total >= 500) {
        const result = total * 0.90;
        res.json(result);
    } else {
        res.json(total);
    }
});
//----------------------------------------------
app.listen(port,()=>{
    console.log("Sever is running");
});