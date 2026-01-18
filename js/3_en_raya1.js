"use strict"

// Declaracion
const Board = document.querySelector(`.Board`)
const Cell = Board.querySelectorAll(`.Board-cell`)
const Circle = Board.querySelectorAll(`.Board-circle`)
const Cross = Board.querySelectorAll(`.Board-cross`)
const CirclewWinner = Board.querySelector(`.board-winCircle`)
const CrosswWinner = Board.querySelector(`.board-winCross`)
const Close = Board.querySelectorAll(`.board-close`)
const Restart = Board.querySelectorAll(`.board-restart`)

const positionWin = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
]

// Para la realización de esta función se ha solicitado ayuda en una parte de la función a la IA de Googl AI Studio
let Win = () => {
    let WinCircle = false
    let WinCross = false

    positionWin.forEach((eachComb, index) => {
        if (Circle[eachComb[0]].classList.contains(`isVisible`) &&
            Circle[eachComb[1]].classList.contains(`isVisible`) &&
            Circle[eachComb[2]].classList.contains(`isVisible`)) {
            WinCircle = true
        }
    })

    positionWin.forEach((eachComb, index) => {
        if (Cross[eachComb[0]].classList.contains(`isVisible`) &&
            Cross[eachComb[1]].classList.contains(`isVisible`) &&
            Cross[eachComb[2]].classList.contains(`isVisible`)) {
            WinCross = true
        }
    })

    if (WinCircle) {
        CirclewWinner.classList.add(`isOpen`)
    }

    if (WinCross) {
        CrosswWinner.classList.add(`isOpen`)
    }
}

// CUANDO CLICK en .Board-cell
// .Board-circle LE ADD CLASS isVisible
Cell.forEach((eachCell, index) => {
    Cell[index].addEventListener(`click`, () => {
        Circle[index].classList.add(`isVisible`)
        Win()
    })
    CirclewWinner.classList.remove(`isOpen`)
    CrosswWinner.classList.remove(`isOpen`)
})

// CUANDO CLICK en .Board-circle
// .Board-circle LE REMOVE CLASS isVisible
// .Board-circle LE ADD CLASS isClosed
// .Board-cross LE ADD CLASS isVisible
Circle.forEach((eachCircle, index) => {
    Circle[index].addEventListener(`click`, (e) => {
        // Stop propagation, so the parent does not take the "isVisible" class
        e.stopPropagation()
        // Circle
        Circle[index].classList.remove(`isVisible`)
        // Cross
        Cross[index].classList.add(`isVisible`)
        Win()
    })
})

// CUANDO CLICK en .Board-cross
// .Board-cross LE REMOVE CLASS isVisible
// .Board-cross LE ADD CLASS isClosed
Cross.forEach((eachCross, index) => {
    Cross[index].addEventListener(`click`, (e) => {
        // Stop Propagation
        e.stopPropagation()
        // Cross
        Cross[index].classList.remove(`isVisible`)
        Win()
    })
})

// Restart
Restart.forEach((eachRestart, index) => {
    Restart[index].addEventListener(`click`, (e) => {
        CirclewWinner.classList.remove(`isOpen`)
        CrosswWinner.classList.remove(`isOpen`)
        Cross.forEach((eachCross, index) => {
            Cross[index].classList.remove(`isVisible`)
        })
        Circle.forEach((eachCircle, index) => {
            Circle[index].classList.remove(`isVisible`)
        })
    })
})

// Close
Close.forEach(( eachClose, index ) => {
    Close[index].addEventListener(`click`, () =>{
        CirclewWinner.classList.remove(`isOpen`)
        CrosswWinner.classList.remove(`isOpen`)
    })
})