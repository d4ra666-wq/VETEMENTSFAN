const titlescreen = document.querySelector('.title__screen');
const titlebutton = document.querySelector('.title__button');

if (titlebutton && titlescreen) titlebutton.addEventListener('click', () => {
    titlescreen.classList.add('is-closing')
})

if (titlebutton && titlescreen) titlebutton.addEventListener('click', () => {
    titlebutton.classList.add('is-closing')
})

if (titlescreen) titlescreen.addEventListener('transitionend', (event) => {
    if (event.propertyName === 'opacity') {
        titlescreen.hidden = true
    }
})
