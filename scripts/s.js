var myHeading = document.querySelector('h1');
myHeading.textContent = 'Mozilla is kaif!';



var myImage = document.querySelector('img');
myImage.onclick = function() {
    var mySrc = myImage.getAttribute('src');
    if(mySrc === 'image/firefox.png') {
     myImage.setAttribute ('src','image/fox2.png');
    } else {
     myImage.setAttribute ('src','image/firefox.png');
    }
}
var myButton = document.querySelector('button');
var myHeading = document.querySelector('h1');

myButton.onclick = function() {
setUserName();
}

function setUserName() {
    var myName = prompt('Please enter your name.');
    localStorage.setItem('name', myName);
    myHeading.innerHTML = 'Mozilla is kaif, ' + myName;
}
if(!localStorage.getItem('name')) {
    setUserName();
    } else {
    var storedName = localStorage.getItem('name');
    myHeading.innerHTML = 'Mozilla is kaif, ' + storedName;
}
