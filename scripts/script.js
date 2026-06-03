
const inputtext = document.getElementById("input-text");
const addBtn = document.getElementById("input-btn");
const error = document.getElementById("errorZone");
const task = document.getElementById("tasklist");
const delBtn = document.getElementById("btn-del");

// Message d'erreur :

function message() {
    let tempo = inputtext.value;
    if (tempo.trim() == "") {
        error.innerHTML = `<div class="alert alert-danger">Veuillez renseigner une tâche</div>`;
    }
    else {
        error.innerHTML = "";
        let newLis = document.createElement("li");
        newLis.className = "list-group-item list-group-item-primary d-flex justify-content-between mb-2";
        newLis.innerHTML = `
        <span>${tempo}</span>

        <button class="btn btn-danger btn-sm" type="button">
            <i class="bi bi-trash"></i>
        </button>
        `
        task.appendChild(newLis);
        inputtext.value = "";
        localStorage.setItem('data', task.innerHTML);

        const del = newLis.querySelector("button");
        del.addEventListener("click", function () {
            newLis.remove()
            localStorage.removeItem('data');
        });

        delBtn.addEventListener("click", function () {
            newLis.remove();
            localStorage.clear
        });
    }
};

addBtn.addEventListener("click", message);

task.innerHTML = localStorage.getItem('data');

// document.getElementById("delete")