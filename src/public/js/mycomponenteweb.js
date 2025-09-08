const mycomponenteweb = {
    // GET /api/list
    async list(){
        const res = await fetch('api/list');
        if(!res.ok){
            throw new Error('Error al listar las paginas');
        }
        return await res.json();
    },
    // POST /api/new
    async new({ruta, texto}){
        const res = await fetch('/api/new',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'},
            body: JSON.stringify({ruta, texto})
        })
        if(!res.ok){
            throw new Error('Error al crear la pagina');
        }
        return await res.json();
    },
    // POST /api/edit/:ruta
    async edit({ruta, texto}){
        const res = await fetch(`/api/edit/${ruta}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'},
            body: JSON.stringify({ruta, texto})
        })
        if(!res.ok){
            throw new Error('Error al crear la pagina');
        }
        return await res.json();
    },
    // DELETE /api/delete/:ruta
        async delete({ruta}){
        const res = await fetch(`/api/delete/${ruta}`,{
            method: 'DELETE'
        })
        if(!res.ok){
            throw new Error('Error al borrar la pagina');
        }
        return await res.json();
    },
}
