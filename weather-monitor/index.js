var express = require("express");

var app = express();

var http = require("http").Server(app);

var io = require("socket.io")(http);

app.use(express.static("public"));

app.get("/", function(req, res) {

    res.sendFile(__dirname + "/public/index.html");

});

io.on("connection", function(socket) {

    console.log("Користувач підключився");

    var interval;

    socket.on("start weather", function(data) {

        clearInterval(interval);

        interval = setInterval(function() {

            var weather = {

                city: data.city,

                temperature: (Math.random() * 35).toFixed(1),

                pressure: Math.floor(Math.random() * 40 + 720),

                wind: Math.floor(Math.random() * 20),

                precipitation: [
                    "Сонячно",
                    "Дощ",
                    "Хмарно",
                    "Сніг"
                ][Math.floor(Math.random() * 4)]

            };

            socket.emit("weather update", weather);

        }, Number(data.frequency));

    });

    socket.on("disconnect", function() {

        console.log("Користувач відключився");

        clearInterval(interval);

    });

});

http.listen(3000, function() {

    console.log("Сервер працює на порту 3000");

});