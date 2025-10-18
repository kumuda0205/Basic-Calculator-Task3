let display=document.getElementById('display');
let buttons=document.getElementsByClassName("key");
for(let i=0; i<buttons.length;i++){
    buttons[i].addEventListener("click",function(){
        display.value+=this.textContent;
    });
}
document.getElementById("clear").addEventListener("click", function(){
    display.value="";
});
document.getElementById("equal").addEventListener("click",function(){
    let input= display.value;
    let result=0;
    if(input.includes("+")){
        let parts=input.split("+");
        result=Number(parts[0])+Number(parts[1]);
    } else if (input.includes("-")){
        let parts=input.split("-");
        result=Number(parts[0]-Number(parts[1]));
    } else if (input.includes("*")){
        let parts=input.split("*");
        result=Number(parts[0]*Number(parts[1]));
    } else if (input.includes("/")){
        let parts=input.split("/");
        result=Number(parts[0]/Number(parts[1]));
    } else{
        result="Error";
    }
    display.value=result;
});