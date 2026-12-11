import { hero } from "./state.js";
import {map, mapBattle} from './map.js';

export const worldGrid = document.querySelector('#world-grid');
export const battleGrid = document.querySelector('#battle-grid');

export const appearanceBtn = document.querySelector('#appearance-button'); // Кнопка при наступании на врага или золото
export const gold = document.querySelector('#gold'); // Золото в навбаре
export const army = document.querySelector('#army'); // Армия в навбаре
export const worldScreen = document.querySelector('#world-screen'); // Глобальная карта
export const battleScreen = document.querySelector('#battle-screen'); // Арена боя

// ----   Отрисовка карты   ----

export function renderWorldMap(){
    let mind = document.createDocumentFragment();  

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

    worldGrid.append(mind);
}

// ---- Функция отрисовки героя ----
export function renderHero(container, unit){
    const targetCell = container.querySelector(`[data-x="${unit.x}"][data-y="${unit.y}"]`); // Поиск координат у div
    const oldHeroCell = container.querySelector('.hero');
    if(oldHeroCell){
        oldHeroCell.classList.remove('hero')
    }
    targetCell.classList.add('hero');
}

// ---- Функция появления кнопки (Открыть сундук и в БОЙ!)----

export function appearanceButton(){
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

export function randerBattleMap(){
    let mapBattleRender = document.createDocumentFragment();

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
    
    battleGrid.append(mapBattleRender);
}