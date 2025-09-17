var express = require('express'); 
var formidable = require('formidable'); 
var app = express(); 
app.use(express.static(__dirname + '/www'));
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});
app.get('/submitdata', function (req, res) { 
    res.send({ name: req.query.fname + ' ' + req.query.lname, email: req.query.email, message:req.query.message }); 
}); 
app.post('/submitdata', function (req, res) { 
    var form = new formidable.IncomingForm(); 
    form.parse(req, function (err, fld) { 
        res.send({ 
            name: fld.fname + ' ' + fld.lname, email: fld.email, message: fld.message 
        }); 
    }); 
});
app.listen(5000); 
console.log("Server is running at the port 5000");