//register
let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newGamebtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turno=true;
let count=0;
const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () =>{
    let turno=true;
    count=0;
    enableboxes();
    msgContainer.classList.add("hide");
}
//add eventlistener for the generating an event   
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{

        console.log("box was clicked");
        if(turno===true){
            box.innerText='o';
            turno=false;
        }
        else{
            box.innerText='x';
            turno=true;
        }
        box.disabled=true;
        count++;
        if(count==9){
            showdraw();
        }
        checkwinner();
    });
});

const disableboxes=()=>{
    for (let box of boxes){
        box.disabled=true;
    }
}

const enableboxes=()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}


const showwinner=(winner)=>{
    msg.innerText=`Congratulation winner is ${winner}`; 
    msgContainer.classList.remove("hide");
    disableboxes();
}

const showdraw = () =>{
    msg.innerText="Draw"
    msgContainer.classList.remove("hide");
    disableboxes();
    count=0;
}

const checkwinner=()=>{
    for(pattern of win){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
        if(pos1val!="" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("Winner",pos1val);
                showwinner(pos1val);
               
            }     
            
        }
    }
};

newGamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);