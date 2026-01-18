"use strict"

// Declaracion
const container = document.querySelector(`.Container`)
const CorrectCell = container.querySelectorAll(`.Subcontainer-cell--correct`)
let conjunto = []
const Tick = container.querySelectorAll(`.tick`)
const Winner = container.querySelector(`.Subcontainer-win`)
const WinnerClose = container.querySelector(`.Win-button--close`)
const WrongCell = container.querySelectorAll(`.Subcontainer-cell--wrong`)
const Lose = container.querySelector(`.Subcontainer-lose`)
const LoseClose = container.querySelector(`.Lose-button--restart`)

// ------------------------------------------------

// CUANDO CLICK en .Subcontainer-cell--correct
// .tick LE ADD CLASS isCorrect
CorrectCell.forEach(( eachCorrect, index ) =>{
    CorrectCell[index].addEventListener(`click`, () =>{
        // Si tiene la clase lo dejamos como esta
        // Si no la tiene, se le añade y se mete en el array conjunto
        if (Tick[index].classList.contains(`isCorrect`)){}
        else {
            Tick[index].classList.add(`isCorrect`)
            conjunto.push(Tick[index])
        }

        // Si tienen la misma longitud, es que se han señalado correctamente las celdas
        if (conjunto.length === CorrectCell.length){
            Winner.classList.add(`isOpen`)
        }
    })
})

// CUANDO CLICK en .Win-button--close
// .Win-button--close LE REMOVE CLASS isOpen
WinnerClose.addEventListener(`click`, () =>{
    Winner.classList.remove(`isOpen`)
})

// --------------------------------------

// Lose

// CUANDO CLICK en .Subcontainer-cell--wrong
// .cross LE ADD CLASS isWrong

WrongCell.forEach(( eachWrong, index ) =>{
    WrongCell[index].addEventListener(`click`, () =>{
        Lose.classList.add(`isOpen`)
    })
})

// CUANDO CLICK en .Lose-button
// .Lose-button LE REMOVE CLASS isOpen
LoseClose.addEventListener(`click`, () =>{
    Tick.forEach(( eachCorrect, index ) =>{
        Tick[index].classList.remove(`isCorrect`)
    })
    conjunto = []
    Lose.classList.remove(`isOpen`)
})