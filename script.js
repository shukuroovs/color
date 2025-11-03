// const yoshSorash = prompt ('yoshingizni kiriting')
// if (yoshSorash >= 18 ) {
//     alert ('xush kelibsiz!')
// } else {
//     alert ('yoshingiz yetmaydi')
// }
// function helloJs() {
//     alert ('togri')
// }

// helloJs()

// function clickJs() {
//     alert ('bosildi')
// }

// const body = document.querySelector('body')

// function qorongi() {
//     body.style.backgroundColor = 'black';

// }

// function kunduzgi() {
//     body.style.backgroundColor = 'white'
// }

const body = document.querySelector('body');
const title = document.querySelector('.kopy');
const p = document.querySelector('.age');
const btn = document.querySelector('.font');
const logo1 = document.querySelector('.logo-white');
const logo2 = document.querySelector('.logo-black');
const ul = document.querySelector('.go');
const btn2 = document.querySelector('.rang');
const btn3 = document.querySelector('.qora')

function oqRang() {
    body.style.backgroundColor = '#C4B5A5';
    title.style.color = 'black';
    p.style.color = 'black';
    btn.style.color = 'black';
    logo1.style.display = 'none';
    logo2.style.display = 'block';
    ul.style.color = 'black';
    btn2.style.color = 'black';
    btn2.style.backgroundColor = 'orange';
    btn3.style.backgroundColor = 'black'
    
}

function qoraRang() {
    body.style.backgroundColor = 'black';
    title.style.color = 'white';
    p.style.color = 'white';
    btn.style.color = 'white';
    logo2.style.display = 'none';
    logo1.style.display = 'block';
    ul.style.color = 'white';
    btn2.style.color = 'white';
    btn2.style.backgroundColor = '#C4B5A5';
    btn3.style.backgroundColor = 'orange'
    
}