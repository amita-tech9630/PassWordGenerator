let btn_val=document.getElementById("btn_check");
let password_input= document.getElementById("Input_val");

btn_val.addEventListener("click",generate);
function generate(){
    let upper_case=document.querySelector("#uppercase").checked;
let passkey="";
let lower_case=document.querySelector("#lowercase").checked;
// let number=document.querySelector(". number").check;
let Symbol=document.querySelector("#Symbol").checked;

    let upper_char="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lower_char="abcdefghijklmnopqrstuvwxyz";
    // let number_char="0123456789";
    let Symbol_char="!@#$%^&*()_-=+{}[]:;<>?/|";
    let allchar="";
    if(upper_case) allchar += upper_char;
    if(lower_case) allchar +=lower_char;
    // if(number) allchar += number_char;
    if(Symbol) allchar += Symbol_char;
    if (allchar ===""){
        password_input.value="select al least one";
        return ;
    }
else

{for(let i=0;i<=7;i++)
{
passkey+=allchar[Math.floor(Math.random()*allchar.length)];

    // password_input.value=allchar[Math.floor(Math.random()*allchar.length)]
}
password_input.value=passkey;
}

}
