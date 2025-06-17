const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const split = require('split');
const utf8 = require('utf8');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));
app.use(express.static(path.join(__dirname, "public")));

app.get('/', (req, res) => {
    fs.readdir(`./files` , function(err,files){
        res.render("index" , {files:files} , );
    })
}); 

app.post('/create', (req, res) => {
    fs.writeFile(`./files/${req.body.heading.split(' ').join('')}.txt`,req.body.details,function(err){
        res.redirect("/");
    });
});

app.get('/file/:filename', (req, res) => {
    fs.readFile(`./files/${req.params.filename}`, 'utf8', function(err, filedata){
        res.render('show', {filename: req.params.filename , filedata: filedata})
    })
})

app.get('/edit/:filename', (req, res) => {
    res.render('edit' , {prev: req.params.filename});
})

app.post('/edit', (req, res) => {
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.next}.txt`, function(err){
        res.redirect('/');
    });
});



app.listen(3000);