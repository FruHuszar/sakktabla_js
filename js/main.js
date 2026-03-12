let boardElement = document.getElementById("chessboard");

function drawChessboard(){
    let szoveg = ""
    for (let j=0; j<8; j++){
        for (let i=0; i<8; i++){
            szoveg += `<div class="box"></div>`;
        }
    }
    boardElement.innerHTML = szoveg;
}    

function styleChessboard(){
    let box = document.getElementsByClassName("box");
    for(let i = 0; i < box.length; i++){
        let evenOdd = (Math.floor(i / 8)) +  (i % 8);
        let color = (evenOdd%2===0) ? "var(--color-white)" : "var(--color-black)";
        box[i].style.backgroundColor = color;
    }
}

function eventsNumbersOfEvenOdd(){
    let box = document.getElementsByClassName("box");
    for(let i = 0; i < box.length; i++){
        let number = (Math.floor(i / 8)) +  (Math.floor(i % 8));
        box[i].addEventListener("click", function(){box[i].innerHTML=`<p>${number}</p>`; box[i].style.backgroundColor="transparent"; box[i].style.border = "1px solid grey";
   });
    }
}

drawChessboard();
styleChessboard();
eventsNumbersOfEvenOdd()