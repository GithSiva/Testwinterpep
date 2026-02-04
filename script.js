let x = document.querySelector("#emojigenerator"); 

const e = ['😊','😂','🤣','❤️','😍','😒','👌','😘','💕','😁','👍','🙌','🤦‍♀️','🤦‍♂️','🤷‍♀️','🤷‍♂️','✌️','🤞','😉','😎','🎶','😢','💖','😜'];

function generateEmoji(){    
    let r = Math.floor(Math.random() * e.length);
    x.textContent = e[r];
}
