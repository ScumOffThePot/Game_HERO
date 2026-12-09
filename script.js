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
    x: 0,
    y: 1,
    gold: 0,
}
// Хранилище для всех тегов див, чтобы не отрисовывать их по одному для 
// экономии памяти 

let mind = document.createDocumentFragment();  

// ----   Отрисовка карты   ----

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
const appearanceBtn = document.querySelector('#appearance-button');
const gold = document.querySelector('#gold');


renderHero() // Вызываем 1 раз в самом начале, чтобы поставить на стартовую позицию

// ---- Передвижение игрока ----

document.addEventListener('keydown', (event) => {
    let nextY = hero.y;
    let nextX = hero.x;
    switch (event.code){
        case 'KeyW':
            nextY -= 1;
            break;
        case 'KeyS':
            nextY += 1;
            break;
        case 'KeyA':
            nextX -= 1;
            break;
        case 'KeyD':
            nextX += 1;
            break;
        default:
            return;
    }
    if((nextY >= 0 && nextY < 10) && (nextX >= 0 && nextX < 10)){
        if(map[nextY][nextX] !== 1){
            hero.y = nextY;
            hero.x = nextX;
            renderHero(hero.y,hero.x);
        }
    }
})

// ----  Действие по кнопке (Открыть сундук / в бой) ----

appearanceBtn.addEventListener('click', () => {
    hero.gold += 100;
    gold.textContent = hero.gold;
    let dd = document.querySelector('.hero').classList.remove('chest');
    console.log(document.querySelector(`[data-y="${hero.y}"][data-x="${hero.x}"]`));
    console.log(`data-y="${hero.y}"`);
    map[hero.y][hero.x] = 0;
    console.log(map)
    

})

// ---- Функция отрисовки героя ----
function renderHero(y,x){
    const targetCell = document.querySelector(`[data-x="${hero.x}"][data-y="${hero.y}"]`); // Поиск координат у div
    const oldHeroCell = document.querySelector('.hero');
    if(oldHeroCell){
        oldHeroCell.classList.remove('hero')
    }
    targetCell.classList.add('hero');
    appearanceButton(y,x);

}

// ---- Функция появления кнопки (Открыть сундук и в БОЙ!)----

function appearanceButton(nextY,nextX){
    switch (map[hero.y][hero.x]){
        case 3:
            appearanceBtn.classList.remove('hidden');
            appearanceBtn.textContent = `Открыть сундкук`
            break;
        case 4:
            appearanceBtn.classList.remove('hidden');
            appearanceBtn.textContent = `В бой!`
            break;
        default:
            appearanceBtn.classList.add('hidden');
            break;
    }
}

// ---- Функция открытия сундука или атаки врага ----
function useButton(){
    const appearanceBtn = document.querySelector('#appearance-button');

}