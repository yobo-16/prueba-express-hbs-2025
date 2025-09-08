const express = require('express');
const router = express.Router();
const myweb = require('../myweb');

// GET

// List all webs
router.get('/list', (req, res)=>{
    try {
        const data = myweb.list();
        res.json(data);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error interno del server' });
    }
})

// POSTS

router.post('/new', (req, res)=>{
    try {
        const {ruta, texto} = req.body;
        if(!ruta || !texto){
            return res.status(400).json({ error: 'Faltan datos' });
        }
        const created = myweb.newPage(ruta, texto);
        return res.status(201).json(created);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error interno del server' });
    }
})

// Edit page

router.post('/edit/:ruta',(req, res)=>{
    try {
        const {texto}= req.body;
        if(!texto){
            return res.status(400).json({ error: 'Faltan datos' });
        }
        const updated = myweb.edit(req.params.ruta, texto);
        return res.json(updated);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error interno al editar' });
    }
})

// Delete page
router.delete('/delete/:ruta',(req, res)=>{
    try {
        const result = myweb.del(req.params.ruta);
        if(!result){
            return res.status(400).json({ error: 'Falta la ruta' });
        }
        return res.json(result);
        
    } catch (error) {
        console.log(error);
        res.status(404).json({error: 'No se encontró la ruta'})
    }
})

module.exports = router;