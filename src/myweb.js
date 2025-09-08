const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/webs.json');

const readData = () => {
    try {

        const raw = fs.readFileSync(dataPath, 'utf-8');
        const parsed = JSON.parse(raw)

        if (parsed) {
            return parsed
        } else {
            return { webs: [] }
        }


    } catch (error) {
        console.log(error)
        return { webs: [] }
    }
};

const writeData = (data) => {
    try {
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.log(error);
    }

}

// Lista

const list = () =>{
    const data = readData();
    return data.webs || []; // Sino hay retorno un arr vacío
}

// ruta
const get = (ruta)=>{
    // Buscar la ruta
    const data = readData();
    const entry = data.webs.find(w => w.ruta === ruta);
    if (!entry){
        throw new Error('No existe la ruta')
    }

    // Leer el archivo
    const filePath = path.join(__dirname, '..', entry.file);
    if(!fs.existsSync(filePath)){
        throw new Error('No existe el archivo');
    }
    return fs.readFileSync(filePath, 'utf-8');
}


// New page

const newPage = (ruta, texto)=>{
    const data = readData();
    const existe = data.webs.find(w => w.ruta === ruta);
    if (existe){
        throw new Error('La ruta ya existe');
    }

    // Contenido
    let content = '';
    if(texto !== undefined && texto !== null){
        content = texto;
    }

    // Crear archivo
    const relFile = `pages/${ruta}.html`;
    const filePath = path.join(__dirname, '..', relFile);
    fs.writeFileSync(filePath, String(content), 'utf-8');
    
    // Actualizar data
    data.webs.push({ruta, file: relFile});
    writeData(data);
    return {ruta, file: relFile};
};

// Editar

const edit = (ruta, texto)=>{
    const data = readData();

    const entry = data.webs.find(w=> w.ruta === ruta);
    if(!entry){
        throw new Error('No existe la ruta en el JSON');
    }

    const filePath = path.join(__dirname, '..', entry.file);
    if(!fs.existsSync(filePath)){
        throw new Error(`No existe el archivo ${filePath}`);
    }

    // Contenido
    let content = '';
    if(texto !== undefined && texto !== null){
        content = texto;
    }

    // Guardar cambios
    fs.writeFileSync(filePath, String(content), 'utf-8');
    return {ruta, file: entry.file};

}

// Borrar

const del = (ruta)=>{
    const data = readData();
    if(ruta === 'main'){
        throw new Error('No se puede borrar el main 😎')
    };

    const entry = data.webs.find(w=> w.ruta === ruta);
    if(!entry){
        throw new Error(`La ruta ${ruta} no existe en el JSON`);
    }

    // Se borra del JSON
    const filePath = path.join(__dirname, '..', entry.file);
    if(fs.existsSync(filePath)){
        fs.unlinkSync(filePath)
    }
    // Actualizar data
    data.webs = data.webs.filter(w => w.ruta !== ruta)
    writeData(data)
    return {deleted: ruta}

};


const myweb ={
    list: () => list(),
    get: (ruta)=> get(ruta),
    newPage: (ruta, texto)=>newPage(ruta, texto),
    edit: (ruta, texto)=>edit(ruta, texto),
    del: (ruta)=>del(ruta)
}


module.exports = myweb;

