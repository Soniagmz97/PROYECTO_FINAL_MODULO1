"use strict"

// Declaracion
const container = document.querySelector(`.Container`)
const Cover = container.querySelectorAll(`.Subcontainer-cover`)
const CorrectCell = container.querySelectorAll(`.Subcontainer-square--secure`)
const WrongCell = container.querySelectorAll(`.Subcontainer-square--danger`)
const Lose = container.querySelector(`.Subcontainer-lose`)
const Explosion = container.querySelector(`.Lose-explosion`)
const Restart = container.querySelector(`.Lose-button`)
const Subcontainer = container.querySelector(`.Container-subcontainer`)
const Win = container.querySelector(`.Win-info`)
const ExplosionWin = container.querySelector(`.Win-explosion`)
const CloseWin = container.querySelector(`.Win-button--close`)
const Square = container.querySelectorAll(`.Subcontainer-square`)
const Span = container.querySelectorAll(`.Subcontainer-span`)
const Bomb = container.querySelector(`.Container-bomb`)
let conjunto = []

// CUANDO CLICK en .Subcontainer-square--danger
// .Subcontainer-lose LE ADD CLASS isOpen
WrongCell.forEach((eachWrongCell, index) => {
    WrongCell[index].addEventListener(`click`, () => {
        Lose.classList.add(`isOpen`)
        Explosion.classList.add(`isExploted`)
    })
})



// CUANDO CLICK en .Lose-button
// Subcontainer-lose LE REMOVE CLASS isOpen
// .Subcontainer-cover LE REMOVE CLASS  isClosed
Restart.addEventListener(`click`, () => {
    // Close alert
    Lose.classList.remove(`isOpen`)
    // Hide Span
    Span.forEach(( eachSpan, index ) => {
        Span[index].classList.remove(`isOpen`)
    })
    // Recover cells
    Cover.forEach((eachCover, index) => {
        Cover[index].classList.remove(`isClosed`)
    })
})

// CUANDO CLICK en .Subcontainer-cover
// .Subcontainer-cover LE ADD CLASS isClosed
// IF (Square[index] CONTAINS `isVisited`)
// conjunto LE PUSH Square[index]
// IF (conjunto.length === Subcontainer.length - 10)
// .Subcontainer-win LE ADD CLASS isOpen
Cover.forEach((eachCover, index) => {
    Cover[index].addEventListener(`click`, () => {
        Span[index].classList.add(`isOpen`)
        Cover[index].classList.add(`isClosed`)
        if ((Square[index].classList.contains(`isVisited`) === true) || (Square[index].classList.contains(`Subcontainer-square--danger`) === true)) { }
        else {
            Square[index].classList.add(`isVisited`)
            conjunto.push(Square[index])
        }

        if (conjunto.length === CorrectCell.length) {
            Win.classList.add(`isOpen`)
            ExplosionWin.classList.add(`isExploted`)
        }
    })
})

// CUANDO CLICK en .Win-button--close
// .Win-button--close LE REMOVE CLASS isOpen
CloseWin.addEventListener(`click`, () => {
    Win.classList.remove(`isOpen`)
    ExplosionWin.classList.remove(`isExploted`)
})

// CUANDO CLICK en .Container-bomb
// restar
Bomb.addEventListener(`click`, () => {
    // Close alert
    Lose.classList.remove(`isOpen`)
    // Hide Span
    Span.forEach(( eachSpan, index ) => {
        Span[index].classList.remove(`isOpen`)
    })
    // Recover cells
    Cover.forEach((eachCover, index) => {
        Cover[index].classList.remove(`isClosed`)
    })
    // Remove conjunto
    conjunto = []
})