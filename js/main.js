"use strict"

// Declaration
const StartScreen = document.querySelector(`.Screen-start`)
const StartClose = document.querySelector(`.Screen-button`)
const ScreenMenu = document.querySelectorAll(`.Screen-menu`)
const Menus = document.querySelector(`.Nav-menus`)
const Menu = document.querySelector(`.Nav-button`)
const ScreenLevels = document.querySelector(`.Screen-levels`)
const Laberinto = document.querySelector(`.Screen-menu--laberinto`)
const LevelsLaberinto = document.querySelector(`.Levels-laberinto`)
const Buscaminas = document.querySelector(`.Screen-menu--buscaminas`)
const LevelsBuscaminas = document.querySelector(`.Levels-buscaminas`)
const TresEnRaya = document.querySelector(`.Screen-menu--tresEnRaya`)
const LevelsTresEnRaya = document.querySelector(`.Levels-tresEnRaya`)
const Mario = document.querySelector(`.Screen-menu--mario`)
const LevelsMario = document.querySelector(`.Levels-mario`)
const LevelsGame = document.querySelectorAll(`.Levels-game`)

// CUANDO CLICK en .Screen-button
// .Screen-start LE ADD CLASS isClosed
StartClose.addEventListener(`click`, () => {
    StartScreen.classList.add(`isClosed`)
})

// CUANDO CLICK en .Screen-menu
// .Screen-levels LE ADD CLASS isOpen
ScreenMenu.forEach((eachMenu, index) => {
    ScreenMenu[index].addEventListener(`click`, () => {
        ScreenLevels.classList.add(`isOpen`)
        // if (ScreenMenu[index].classList.contains(`Screen-menu--tresEnRaya`)){}
        // else{
        //     ScreenLevels.classList.add(`isOpen`)
        // }
    })
})

// CUANDO CLICK en .Screen-menu--laberinto
// .Levels-laberinto LE ADD CLASS isOpen
Laberinto.addEventListener(`click`, () => {
    LevelsLaberinto.classList.add(`isOpen`)
    LevelsBuscaminas.classList.add(`isClosed`)
    LevelsMario.classList.add(`isClosed`)
    LevelsTresEnRaya.classList.add(`isClosed`)
})

// CUANDO CLICK en .Screen-menu--buscaminas
// .Levels-buscaminas LE ADD CLASS isOpen
Buscaminas.addEventListener(`click`, () => {
    LevelsBuscaminas.classList.add(`isOpen`)
    LevelsLaberinto.classList.add(`isClosed`)
    LevelsMario.classList.add(`isClosed`)
    LevelsTresEnRaya.classList.add(`isClosed`)
})

// CUANDO CLICK en .Screen-menu--tresEnRaya
// .Levels-tresEnRaya LE ADD CLASS isOpen
TresEnRaya.addEventListener(`click`, () => {
    LevelsTresEnRaya.classList.add(`isOpen`)
    LevelsMario.classList.add(`isClosed`)
    LevelsLaberinto.classList.add(`isClosed`)
    LevelsBuscaminas.classList.add(`isClosed`)
})

// CUANDO CLICK en .Screen-menu--mario
// .Levels-mario LE ADD CLASS isOpen
Mario.addEventListener(`click`, () => {
    LevelsMario.classList.add(`isOpen`)
    LevelsLaberinto.classList.add(`isClosed`)
    LevelsBuscaminas.classList.add(`isClosed`)
    LevelsTresEnRaya.classList.add(`isClosed`)
})

// CUANDO CLICK en .Nav-button
// .Nav-menus LE TOGGLE CLASS isDropdown
Menu.addEventListener(`click`, () =>{
    Menus.classList.toggle(`isDropdown`)
})