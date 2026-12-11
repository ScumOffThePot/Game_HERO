import { hero, battleHero, state } from "./Js/state.js";
import {mapBattle } from "./Js/map.js";
import { worldGrid, renderWorldMap, renderHero, appearanceBtn,appearanceButton,randerBattleMap, battleGrid,
    worldScreen,battleScreen,army,gold,procedureMapArr,
} from "./Js/render.js";
renderWorldMap()


function generationBettleMap(){
    battleGrid.replaceChildren();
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
}


renderHero(worldGrid, hero); // Вызываем 1 раз в самом начале, чтобы поставить на стартовую позицию

// ---- Передвижение игрока ----

document.addEventListener('keydown', (event) => {
    const currentUnit = state.isBattle ? battleHero : hero; // Координаты в зависимости от боя
    const currentMap = state.isBattle ? mapBattle : procedureMapArr; // Карта в зависимости есть ли бой
    const currentGrid = state.isBattle ? battleGrid : worldGrid; // Отрисовка карты боя или глобальной карты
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
        if(currentMap[nextY][nextX] !== 1 && (currentMap[nextY][nextX] !== 5 || hero.key === true)){
            currentUnit.y = nextY; // Универсальные изменение координатов в зависимости идет ли бой
            currentUnit.x = nextX; // Универсальные изменение координатов в зависимости идет ли бой
            renderHero(currentGrid,currentUnit);

            if (!state.isBattle){ // Проверка на то, идет ли бой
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
            if(!currentMap.flat().includes(4) && state.isBattle === true){
                state.isBattle = false;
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
    if(!state.isBattle){
        switch (map[hero.y][hero.x]){
            case 3:
                hero.gold += 100;
                gold.textContent = hero.gold;
                heroPosition.classList.remove('chest');
                appearanceBtn.classList.add('hidden');
                map[hero.y][hero.x] = 0;
                break
            case 4:
                state.isBattle = true;
                heroPosition.classList.remove('enemy');
                appearanceBtn.classList.add('hidden');
                map[hero.y][hero.x] = 0;
                worldScreen.classList.add('hidden');
                battleScreen.classList.remove('hidden');
                generationBettleMap();
                renderHero(battleGrid, battleHero);
                break
            case 6:
                hero.key += 1;
                heroPosition.classList.remove('key');
                appearanceBtn.classList.add('hidden');
                map[hero.y][hero.x] = 0;
                hero.key = true;
                break

        }
    }    
})


// function procedureMap(rows,columns){
//     const procedureMapArr = [];
//     for(let y = 0; y < rows; y++){
//         const row = [];
//         for(let x = 0; x < columns; x++){
//             if(y === 0 || y === rows - 1 || x === 0 || x === columns - 1){
//                 row.push(1);
//             }
//             else{
//                 row.push(0);
//             }
//         }
//         procedureMapArr.push(row);
//     }
//     return procedureMapArr;
// }

//console.log(procedureMap(20,20));