AOS.init({

duration:1000,
once:true

});


const text = [
"Full Stack Developer",
"Web Application Developer",
"Software Developer"
];


let index=0;
let char=0;


function typing(){

if(char < text[index].length){

document.getElementById("typing").innerHTML += text[index].charAt(char);

char++;

setTimeout(typing,100);

}

else{

setTimeout(()=>{

document.getElementById("typing").innerHTML="";

char=0;

index++;

if(index>=text.length)
index=0;


typing();


},1500);

}

}


typing();
// popup show on load
window.onload = function(){
  document.getElementById("popup").style.display = "flex";
}

// close popup
function closePopup(){
  document.getElementById("popup").style.display = "none";
}
window.onload = function () {

  const sound = document.getElementById("introSound");

  // play sound safely
  if (sound) {
    sound.volume = 0.4;
    sound.play().catch(()=>{});
  }

  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
  }, 3000);
};