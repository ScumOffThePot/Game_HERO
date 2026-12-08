const map = [
    [1,1,1,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,1],
    [1,0,0,1,1,0,0,0,0,1],
    [1,0,0,0,0,2,0,0,0,1],
    [1,0,0,0,1,2,0,0,0,1],
    [1,2,1,4,1,2,4,2,2,1],
    [1,0,0,0,0,2,0,0,0,1],
    [1,0,3,0,2,2,0,0,3,1],
    [1,1,1,1,1,1,1,1,1,1],
]

const worldGrid = document.querySelector('#world-grid');
//const divMap = document.createElement('div');

const hero = {
    x: 1,
    y: 3
}

let mind = document.createDocumentFragment();   

map.forEach((row, y) => {
    console.log(y)
    console.log(row)
    row.forEach((cellValue, x) => {
        const divMap = document.createElement('div');
        divMap.dataset.y = y;
        divMap.dataset.x = x;
        divMap.classList.add('cell');
        if(cellValue === 1){
            divMap.classList.add('rock');
        }
        if(cellValue === 2){
            divMap.classList.add('forest');
        }
        if(cellValue === 3){
            divMap.classList.add('chest');
        }
        if(cellValue === 4){
            divMap.classList.add('enemy');
        }
        mind.append(divMap);
    })
})

worldGrid.append(mind);

const targetCell = document.querySelector(`[data-x="${hero.x}"][data-y="${hero.y}"]`)
targetCell.classList.add('hero')