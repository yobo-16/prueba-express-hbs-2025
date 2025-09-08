require ('dotenv').config();
const myweb = require('./myweb')
const apiRouter = require('./routes/api')

const path = require('path');
const express = require('express');
const morgan = require('morgan');
const {engine} = require('express-handlebars');
const { readData } = require('./myweb');

const app = express();

// Setting

app.set('port', process.env.PORT || 3000);
app.set('views', path.join(__dirname, 'views'));

// HBS

app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout:'main',
    layoutsDir:path.join(app.get('views'), 'layouts'),
    partialsDir:path.join(app.get('views'), 'partials')
}))

app.set('view engine', 'hbs');

// Middlewares
app.use(morgan('dev'));

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rutas

app.get('/', (req, res)=>{
    // res.render('home', { pageTitle: 'Home Page' });
    try {
        const html= myweb.get('main');
        res.render('home', {pageTitle: 'Home', html});
    } catch (error) {
        console.log(error);
        res.status(500).render('404', { pageTitle: 'Not found' });
    }
});

app.get('/admin',(req,res)=>{
    res.render('admin', { pageTitle: 'Admin Dashboard' });
})

app.use('/api', apiRouter)

app.get('/:slug', (req, res) =>{
    const {slug} = req.params;
    try {
        const html = myweb.get(slug);
        res.render('home', {pageTitle: slug, html});
    } catch (error) {
        console.log(error);
       res.status(404).render('404', { pageTitle: 'Not found' });
    }
})


app.use((req, res)=>{
    res.status(404).render('404', { pageTitle: 'Not found' });
})

app.listen(app.get('port'), () => {
  console.log(`Server on:${app.get('port')}`);
});


