function reset(){
    const container = document.querySelector(".container");
    while (container.firstChild){
        container.removeChild(container.firstChild);
    }

    let response = window.prompt("How many squares per side?")
    if (response > 100) {
        response = 100;
    }
    createGrid(response);
}

function createGrid (rows=16) {
    for (let i = 0; i < rows; i++){
    const row = document.createElement('div');
    row.classList.add("row"); //create new row and add row class

    for (let i = 0; i < rows; i++){ //create cols for each row 
        const col = document.createElement('div');
        col.classList.add('col');
        size = 960 / rows;
        col.style.height = `${size}px`;
        col.style.width = `${size}px`;

        col.addEventListener('mouseenter', () => {
            col.style.backgroundColor = "black";
        });
        row.appendChild(col);
    }
    const container = document.querySelector(".container");
    container.appendChild(row);
}
}

createGrid();
