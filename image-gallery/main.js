const button = document.querySelector("button");
const displayedImg = document.querySelector(".displayed-img");
const overlay = document.querySelector(".overlay");
const thumb = document.querySelector(".thumb-bar");
const imgList = thumb.querySelectorAll("img");

for(const img of imgList){
    img.addEventListener("click",() => {
        displayedImg.src = img.src;
        displayedImg.alt = img.alt;
    })
}

button.addEventListener("click",() => {
    console.log("ボタンが押されました");
    const isDirk = overlay.classList.toggle("is-dirk");
    console.log(isDirk);

    if(isDirk === true){
        overlay.style.backgroundColor = "rgb(0 0 0 / 0.5)";
        button.textContent = "明るく";
    }
    else{
        overlay.style.backgroundColor = "rgb(0 0 0 / 0)";
        button.textContent = "暗く"
    }  
})