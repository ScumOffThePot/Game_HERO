const map = [
    [1,1,1,1,1,1,1,1,1,1],
    [0,0,0,5,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,1],
    [1,0,0,1,1,0,0,0,0,1],
    [1,0,0,0,1,2,0,0,0,1],
    [1,0,0,0,0,1,0,0,0,1],
    [1,2,1,4,1,1,4,2,2,1],
    [1,0,0,0,1,2,0,0,0,1],
    [1,6,3,0,1,2,0,0,3,1],
    [1,1,1,1,1,1,1,1,1,1],
]

const mapBattle= [
    [0,0,1,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,1,0,2,0,0,0],
    [0,1,0,2,0,0,0],
    [0,1,0,2,0,0,0],
    [0,0,0,1,0,0,0],
    [0,0,1,1,0,0,0],
]

const arrBlock = [1,5]

const worldGrid = document.querySelector('#world-grid');
const battleGrid = document.querySelector('#battle-grid');
//const divMap = document.createElement('div');

const hero = {
    x: 0,
    y: 1,
    gold: 0,
    army: 10,
    key: 0,
};
const battleHero = { x: 0, y: 0 };
// Хранилище для всех тегов див, чтобы не отрисовывать их по одному для 
// экономии памяти 

let mind = document.createDocumentFragment();  

let mapBattleRender = document.createDocumentFragment();

// ----   Отрисовка карты   ----

map.forEach((row, y) => {
    row.forEach((cellValue, x) => {
        const divMap = document.createElement('div');
        divMap.dataset.y = y;
        divMap.dataset.x = x;
        divMap.classList.add('cell');
        switch (cellValue){
            case 1:
                divMap.classList.add('rock');
                break
            case 2:
                divMap.classList.add('forest');
                break
            case 3:
                divMap.classList.add('chest');
                break
            case 4:
                divMap.classList.add('enemy');
                break
            case 5:
                divMap.classList.add('door');
                break
            case 6:
                divMap.classList.add('key');
                break

        }
        mind.append(divMap);
    })
})

function randerBattleMap(){
    mapBattle.forEach((row,y) => {
        row.forEach((cellValue,x) => {
            const divMapBattle = document.createElement('div');
            divMapBattle.dataset.y = y;
            divMapBattle.dataset.x = x;
            divMapBattle.classList.add('cell');
            switch (cellValue){
                case 1:
                    divMapBattle.classList.add('rock');
                    break
                case 2:
                    divMapBattle.classList.add('forest');
                    break
                case 3:
                    divMapBattle.classList.add('chest');
                    break
                case 4:
                    divMapBattle.classList.add('enemy');

            }
            mapBattleRender.append(divMapBattle);
        })
    })
}

//randerBattleMap();

worldGrid.append(mind);
const appearanceBtn = document.querySelector('#appearance-button'); // Кнопка при наступании на врага или золото
const gold = document.querySelector('#gold'); // Золото в навбаре
const army = document.querySelector('#army'); // Армия в навбаре
const worldScreen = document.querySelector('#world-screen'); // Глобальная карта
const battleScreen = document.querySelector('#battle-screen'); // Арена боя
let isBattle = false; // Флаг боя
let isKey = false;

function generationBettleMap(){
    battleGrid.replaceChildren()
    battleHero.x = 0;
    battleHero.y = 0;
    mapBattle.forEach((row,y) => {
        row.forEach((cellValue,x) => {
            if(x >= 4){
                let random = Math.random() < 0.15 ? true : false;
                if(random){
                    mapBattle[y][x] = 4;
                }
            }
        })
    })
    randerBattleMap();
    battleGrid.append(mapBattleRender);
}


renderHero(worldGrid, hero); // Вызываем 1 раз в самом начале, чтобы поставить на стартовую позицию

// ---- Передвижение игрока ----

document.addEventListener('keydown', (event) => {
    const currentUnit = isBattle ? battleHero : hero; // Координаты в зависимости от боя
    const currentMap = isBattle ? mapBattle : map; // Карта в зависимости есть ли бой
    const currentGrid = isBattle ? battleGrid : worldGrid; // Отрисовка карты боя или глобальной карты
    const rows = currentMap.length;
    const cols = currentMap[0].length;
    let nextY = currentUnit.y; // Универсальные координаты во время боя или глобальная карта
    let nextX = currentUnit.x; // Универсальные координаты во время боя или глобальная карта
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
    if((nextY >= 0 && nextY < rows) && (nextX >= 0 && nextX < cols)){
        if(currentMap[nextY][nextX] !== 1 && (currentMap[nextY][nextX] !== 5 || isKey === true)){
            currentUnit.y = nextY; // Универсальные изменение координатов в зависимости идет ли бой
            currentUnit.x = nextX; // Универсальные изменение координатов в зависимости идет ли бой
            renderHero(currentGrid,currentUnit);

            if (!isBattle){ // Проверка на то, идет ли бой
                appearanceButton(); 
            }
            else{
    
                // ---- Если бой активный, то кушаем врагов наступив на них ----
                switch(currentMap[currentUnit.y][currentUnit.x]){
                    case 4:
                    hero.army -= 1;
                    army.textContent = hero.army;
                    currentGrid.querySelector('.hero').classList.remove('enemy');
                    currentMap[currentUnit.y][currentUnit.x] = 0;
                    console.log(currentMap);
                    break
                }
            }
            // ---- Проверка на то, есть ли враги на карте боя, если нет, то выйти на глобальную карту ----
            if(!currentMap.flat().includes(4) && isBattle === true){
                isBattle = false;
                battleScreen.classList.add('hidden');
                worldScreen.classList.remove('hidden');
                renderHero(worldGrid, hero);
            }
        }

    }
})

// ----  Действие по кнопке (Открыть сундук / в бой) ----

appearanceBtn.addEventListener('click', () => {
    const heroPosition = document.querySelector('.hero')
    if(!isBattle){
        switch (map[hero.y][hero.x]){
            case 3:
                hero.gold += 100;
                gold.textContent = hero.gold;
                heroPosition.classList.remove('chest');
                appearanceBtn.classList.add('hidden');
                map[hero.y][hero.x] = 0;
                break
            case 4:
                isBattle = true;
                hero.army -= 5;
                army.textContent = hero.army;
                heroPosition.classList.remove('enemy');
                appearanceBtn.classList.add('hidden');
                map[hero.y][hero.x] = 0;
                worldScreen.classList.add('hidden');
                battleScreen.classList.remove('hidden');
                battleGrid.append(mapBattleRender)
                generationBettleMap();
                renderHero(battleGrid, battleHero);
                break
            case 6:
                hero.key += 1;
                heroPosition.classList.remove('key');
                appearanceBtn.classList.add('hidden');
                map[hero.y][hero.x] = 0;
                isKey = true;
                break

        }
    }    
})

// ---- Функция отрисовки героя ----
function renderHero(container, unit){
    const targetCell = container.querySelector(`[data-x="${unit.x}"][data-y="${unit.y}"]`); // Поиск координат у div
    const oldHeroCell = container.querySelector('.hero');
    if(oldHeroCell){
        oldHeroCell.classList.remove('hero')
    }
    targetCell.classList.add('hero');
}

// ---- Функция появления кнопки (Открыть сундук и в БОЙ!)----

function appearanceButton(){
    switch (map[hero.y][hero.x]){
        case 3:
            appearanceBtn.classList.remove('hidden');
            appearanceBtn.textContent = `Открыть сундкук`
            break;
        case 4:
            appearanceBtn.classList.remove('hidden');
            appearanceBtn.textContent = `В бой!`
            break;
        case 6:
            appearanceBtn.classList.remove('hidden');
            appearanceBtn.textContent = `Взять ключ!`
            break;
        default:
            appearanceBtn.classList.add('hidden');
            break;
    }
}


