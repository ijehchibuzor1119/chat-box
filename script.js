const screen1 = document.querySelector('#screen1');
const screen2 = document.querySelector('#screen2');
const input1 = document.querySelector('#input1')
const input2 = document.querySelector('#input2')
const btn1 = document.querySelector('#button1')
const btn2 = document.querySelector('#button2')
let msg1;
let msg2;

//For button 
const firstMsg = ()=>{
    msg1 =document.createElement('p')
    msg2 =document.createElement('p')
    ui();
    msg1.textContent = input1.value;
    msg2.textContent = input1.value;
    screen1.appendChild(msg1);
    screen2.appendChild(msg2);
    input1.value = '';
}
btn1.addEventListener('click', firstMsg);

//For button Two

const secondMsg = ()=>{
    msg1 =document.createElement('p')
    msg2 =document.createElement('p')
    msg1.textContent = input2.value;
    msg2.textContent = input2.value;
    uis();
    screen1.appendChild(msg1);
    screen2.appendChild(msg2);
    input2.value = '';
}
btn2.addEventListener('click', secondMsg);

//for styling

const ui = ()=>{
    msg1.style.textAlign = 'right'
}

const uis = ()=>{
    msg2.style.textAlign = 'right'
}
