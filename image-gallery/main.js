const button = document.querySelector("button");
const displayedImg = document.querySelector(".displayed-img");
const overlay = document.querySelector(".overlay");
const thumb = document.querySelector(".thumb-bar");
const imgList = thumb.querySelectorAll("img");

const images = [
  { filename: "pic1.jpg", alt: "人間の目のクローズアップ" },
  { filename: "pic2.jpg", alt: "波のような岩" },
  { filename: "pic3.jpg", alt: "紫と白のパンジー" },
  { filename: "pic4.jpg", alt: "ファラオの墓にある壁画" },
  { filename: "pic5.jpg", alt: "葉の上の大きな蛾" },
];
const srcURL = "Figs"

const changeImg = (img) => {
        displayedImg.src = img.src;
        displayedImg.alt = img.alt;
    }

for(const img of images){
    const object = document.createElement("img");
    object.src = `${srcURL}/${img.filename}`;
    object.alt = img.alt;
    object.tabIndex = 0;
    object.addEventListener("click",() => changeImg(object));
    object.addEventListener("keydown", (e) =>{
        if(e.key === "Enter"){
            changeImg(object);
        }
    })
    thumb.append(object);
}


for(const img of imgList){
    img.addEventListener("click",() => changeImg(img));
    img.addEvnetListener("keydown", (e) =>{
        if(e.key === "Enter"){
            changeImg(img);
        }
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