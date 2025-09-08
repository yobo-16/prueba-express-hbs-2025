(() => {
    const listEl = document.getElementById('pages-list');
    // Elementos formulario
    const formEl = document.getElementById('page-form');
    const slugEl = document.getElementById('slug');
    const htmlEl = document.getElementById('html');
    const resetBtn = document.getElementById('resetBtn');

    // Limpiar formulario
    const clearForm = () => {
        console.log('Clearing form');
        formEl.reset();
        slugEl.disabled = false;
        slugEl.focus();
    }

    // Evento submit
    formEl.addEventListener('submit', async (e) => {
        e.preventDefault();

        const ruta = slugEl.value.trim();
        const texto = htmlEl.value;
        if (!ruta || !texto) {
            alert('Todos los campos son obligatorios');
            slugEl.focus();
            return;
        }
        try {
            if (slugEl.disabled) {
                await mycomponenteweb.edit({ ruta, texto });
            } else {
                await mycomponenteweb.new({ ruta, texto });
            }

            await renderList();
            slugEl.disabled = false;
            clearForm();


        } catch (error) {
            console.log(error);
            alert('Error al crear la página: ' + error.message);
        }


    })
    resetBtn.addEventListener('click', clearForm);

    // Render
    const renderList = async () => {
        listEl.innerHTML = '';
        try {
            const pages = await mycomponenteweb.list();
            pages.forEach(({ ruta, file }) => {

                const li = document.createElement('li');
                li.className = 'list-group-item d-flex justify-content-between align-items-center';

                // Link
                const left = document.createElement('div');
                const link = document.createElement('a');
                link.href = `/${ruta}`;
                link.target = '_blank';
                link.textContent = `/${ruta}`;
                link.className = 'me-2';

                // Info
                const info = document.createElement('span');
                info.textContent = ` - ${file.replace(/^pages\//, '')} `;
                left.appendChild(link);
                left.appendChild(info);

                // Botones
                const right = document.createElement('div');
                right.className = 'btn-group';

                // Delete button
                const delBtn = document.createElement('button');
                delBtn.textContent = 'Borrar';
                delBtn.className = 'btn btn-sm btn-outline-danger';
                delBtn.addEventListener('click', async () => {
                    if (!confirm(`¿Seguro que quieres borrar la página /${ruta}?`)) return;
                    try {
                        await mycomponenteweb.delete({ ruta });
                        await renderList();
                    } catch (error) {
                        console.log(error);
                        alert('Error al borrar la página: ' + error.message);
                    }
                });

                // Edit button
                const editBtn = document.createElement('button');
                editBtn.textContent = 'Editar';
                editBtn.className = 'btn btn-sm btn-outline-primary me-2';
                editBtn.addEventListener('click', async () => {
                    slugEl.value = ruta;
                    slugEl.disabled = true;
                    htmlEl.focus();
                })
                // Append
                right.appendChild(editBtn);
                right.appendChild(delBtn);
                li.appendChild(left);
                li.appendChild(right);
                listEl.appendChild(li);
            });

        } catch (error) {
            console.log(error);
            listEl.innerHTML = '<li>Error al cargar las paginas</li>';
        }
    }
    renderList();
})();