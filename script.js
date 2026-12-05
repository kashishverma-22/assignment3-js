const inputtext = document.getElementById('inputText');
const btn = document.getElementById('submitBtn');
const text = document.getElementById('greetingText');
const  box1 = document.getElementById('box1');
const  box2 = document.getElementById('box2');
const  box3 = document.getElementById('box3');
const  box4 = document.getElementById('box4');


function greetUser(e){
    e.preventDefault();
    const name = inputtext.value;
    text.innerHTML = `Hello, ${name}`;
    
}


function red(){
    box1.style.backgroundColor = 'red';
    box1.style.color = 'white';
}


function green(){
    box2.style.backgroundColor = 'green';
    box2.style.color = 'white';
}

function blue(){
    box3.style.backgroundColor = 'blue';
    box3.style.color = 'white';
}

function yellow(){
    box4.style.backgroundColor = 'yellow';
    box4.style.color = 'black';
}


