"use strict"

// Declaracion
const Character = document.querySelector(`.Board-character`)
const Cell = document.querySelectorAll(`.Board-cell`)
const Lose = document.querySelector(`.Container-lose`)
const Restart = document.querySelector(`.Lose-restart`)
const Win = document.querySelector(`.Container-win`)
const WinClose = document.querySelector(`.Win-close`)
const MarioStop = document.querySelector(`.Character-mario_stop`)
const MarioRun = document.querySelector(`.Character-mario_run`)
const Board = document.querySelector(`.Board`)

// Initial positions
let xInicio = Number(Board.getAttribute(`data-x-inicio`))
let yInicio = Number(Board.getAttribute(`data-y-inicio`))

let xFinal = Number(Board.getAttribute(`data-x-final`))
let x2Final = Number(Board.getAttribute(`data-x2-final`))
let x3Final = Number(Board.getAttribute(`data-x3-final`))
let x4Final = Number(Board.getAttribute(`data-x4-final`))
let x5Final = Number(Board.getAttribute(`data-x5-final`))
let x6Final = Number(Board.getAttribute(`data-x6-final`))

let xCube = Number(Board.getAttribute(`data-x-cube`))
let x2Cube = Number(Board.getAttribute(`data-x2-cube`))

let yFinal = Number(Board.getAttribute(`data-y-final`))
let y2Final = Number(Board.getAttribute(`data-y2-final`))
let y3Final = Number(Board.getAttribute(`data-y3-final`))

let yCube = Number(Board.getAttribute(`data-y-cube`))

// Function upload
const upload = () => {
    Character.style.gridColumn = xInicio
    Character.style.gridRow = yInicio

    // Lose
    if (((xInicio === xFinal || xInicio === x2Final || xInicio === x3Final) && yInicio === yFinal) || 
((xInicio === x4Final || xInicio === x5Final) && yInicio === y2Final) || 
(xInicio === x6Final && yInicio === y3Final)) {
        Lose.classList.add(`isOpen`)
    }

    // Win
    if (xInicio === 9 && (yInicio === 2 | yInicio === 3 | yInicio === 4)) {
        Win.classList.add(`isOpen`)
    }
}

// CUANDO CLICK en ArrowRight
// .Board-character ORDER +1
window.addEventListener(`keydown`, (e) => {
    let lastX = xInicio
    let lastY = yInicio

    // Right
    // x < 9 -> x in range
    if (e.key === `ArrowRight` && xInicio < 9) {
        xInicio++
        MarioStop.style.display = `none`
        MarioRun.classList.add(`isVisual`)
        MarioRun.style.transform = ``
    }

    // Left
    // x > 1 -> x in range
    if (e.key === `ArrowLeft` && xInicio > 1) {
        xInicio--
        MarioRun.classList.add(`isVisual`)
        MarioRun.style.transform = `scaleX(-1)`
    }

    // Down
    // y < 5 -> y in range
    if (e.key === `ArrowDown` && yInicio < 4) {
        yInicio++
    }

    // Up
    // y > 1 -> y in range
    if (e.key === `ArrowUp` && yInicio > 1) {
        yInicio--
    }

    // Cube
    if ((xInicio === xCube || xInicio === x2Cube) && yInicio === yCube) {
        xInicio = lastX
        yInicio = lastY
    }
    else {
        xInicio = xInicio
        yInicio = yInicio
    }

    // Upload positions
    upload()
})

// Restart
// CUANDO CLICK en .Lose-restart
// .Container-lose LE REMOVE CLASS isOpen
// .Board-character grid.column = 1, grid.row = 1
// .Character-mario_stop LE ADD CLASS isVisual
// .Character-mario_run LE REMOVE CLASS isVisual
Restart.addEventListener(`click`, () => {
    Lose.classList.remove(`isOpen`)
    MarioStop.style.display = `grid`
    MarioRun.classList.remove(`isVisual`)
    xInicio = 1
    yInicio = 4
    Character.style.gridColumn = 1
    Character.style.gridRow = 4
})

// Close
// CUANDO CLICK en .Win-close
// .Container-win LE REMOVE CCLASS isOpen
WinClose.addEventListener(`click`, () => {
    Win.classList.remove(`isOpen`)
})