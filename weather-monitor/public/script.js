$(function() {

    var socket = io();

    $("#start").click(function() {

        var city = $("#city").val();

        var frequency = $("#frequency").val();

        socket.emit("start weather", {

            city: city,

            frequency: frequency

        });

    });

    socket.on("weather update", function(data) {

        $("#cityName").text("Місто: " + data.city);

        $("#temp").text(data.temperature);

        $("#pressure").text(data.pressure);

        $("#wind").text(data.wind);

        $("#precipitation").text(data.precipitation);

    });

});