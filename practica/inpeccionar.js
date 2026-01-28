const input = document.querySelector('#cardTarea');
const add = document.getElementById('Agregar');
const validate = document.getElementById('validar');
const listN = document.getElementById('listNotas');

let notes = JSON.parse(localStorage.getItem("notes")) || [];

// guardamos el array en el json 
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
    console.log(`Notes saved in localStorage | Total notes: ${notes.length}`);
}


function renderNote(note) {
    // creacion de las etiquetas de html
    const li = document.createElement("li");
    const span = document.createElement("span");
    const btn = document.createElement("button");

    // con classlist traemos nuestros stylos de css para agregarlo a la etiqueta con appendchild
    btn.classList.add("delete-btn", "bi", "bi-trash");
    span.textContent = note.title;

    // escuchamos el evento de clik y filtramos las notas por id , preguntamos si estamos borrando el id correcto
    btn.addEventListener("click", () => {
        notes = notes.filter(n => n.id !== note.id);
        saveNotes();
        li.remove();
        console.log(`Note deleted: "${note.title}" | Remaining notes: ${notes.length}`);
    });


    // inyectamos las etiquetas ya creadas de html despues del li o lugar asingnado
    li.appendChild(span);
    li.appendChild(btn);
    listN.appendChild(li);
}



function validatein(){
    if (input){
            console.log("confirm input");
            if (input.value === "" ){
                validate.textContent= "You cannot leave this field empty";
                return false
            }
            if(input.value.length <= 3){
                validate.textContent = "The tittle of the card has to be older than 3";
                return false
        }else{
            validate.textContent = "Valid note ";
            return true
        }
    }
}

function createcard() {
    // escucho el evento de agregar nota  
    add.addEventListener('click', e => {
        // preventDefault me carga cierta parte de datos cuando recargo la pagina
        e.preventDefault();

        // creo una variable que me llame la funcion de valida notas y despues retorno el mensaje para evitar que sobre escriba alerta
        const isValid = validatein();
        if (!isValid) return;

        // hago un objeto donde guardare la informacion de las notas para poder que json me lo lea por que solo lee objetos
        const note = {
            id: Date.now(),
            title: input.value
        };

        console.log(`Note added: "${note.title}" | Total notes: ${notes.length}`);

        // llamo las funciones de cargar crear y actualizar json
        notes.push(note);
        saveNotes();
        renderNote(note);
        input.value = "";
    });
}

function loadNotes() {
    notes.forEach(note => renderNote(note));
}

loadNotes();
createcard();