class pet{
    constructor(name,image){
        this.name=name
        this.image=image;   // 這隻寵物的照片路徑，例如 img/dog.jpg
        this.hunger=50;
        this.mood=50
    }
    feed(){
        this.hunger+=20
        if(this.hunger>100){
            this.hunger=100;
        }
        return this.name+"吃得很開心!!(飽足度+20)"
    }
    play(){
        this.mood+=20;
        this.hunger-=10;
        if(this.mood>100){
            this.mood=100;
        }
        if(this.hunger<0){
            this.hunger=0;
        }
        return this.name+("玩得很開心!!(心情+20,飽足度-10)")

    }
    // 時間經過：每隔一段時間呼叫一次，飽足度和心情會慢慢下降
    tick(){
        this.hunger-=3;
        this.mood-=2;
        if(this.hunger<0){
            this.hunger=0;
        }
        if(this.mood<0){
            this.mood=0;
        }
    }
    // 目前狀態：依照數值回傳一句話，餓的狀態優先判斷
    status(){
        if(this.hunger<=20){
            return "肚子好餓… 😣";
        }else if(this.mood<=20){
            return "好無聊，陪我玩… 😢";
        }else if(this.hunger>=70 && this.mood>=70){
            return "超開心！ 😆";
        }else{
            return "心情還不錯 🙂";
        }
    }
}
let myPet;   // 先宣告，按「開始養」時才真的 new 一隻寵物

// 選寵物區的元素
let petType=document.getElementById("pet-type");
let nameInput=document.getElementById("name-input");
let startBtn=document.getElementById("start-btn");
let setupArea=document.getElementById("setup-area");
let gameArea=document.getElementById("game-area");
let petImg=document.getElementById("pet-img");
let petName=document.getElementById("pet-name");

let feedbtn=document.getElementById("feed-btn");
let hung=document.getElementById("hunger");
let msg=document.getElementById("message");
let play=document.getElementById("play-btn");
let mood=document.getElementById("mood");
let petStatus=document.getElementById("pet-status");

// 更新畫面：把寵物目前的數值和狀態顯示出來，每個按鈕按完都呼叫它
function updateScreen(){
  hung.textContent=myPet.hunger;
  mood.textContent=myPet.mood;
  petStatus.textContent=myPet.status();
}

startBtn.addEventListener("click", function(){
  let name=nameInput.value.trim();   // 讀取輸入的名字，trim() 會去掉前後空白
  if(name==""){
    msg.textContent="請先幫牠取名字！";
    return;   // 沒取名字就停在這裡，不往下執行
  }
  myPet=new pet(name, petType.value);   // 用玩家選的動物（照片路徑）和名字做出寵物

  // 把寵物顯示到畫面上
  petImg.src=myPet.image;   // 換成這隻寵物的照片
  petImg.alt=myPet.name;
  petName.textContent=myPet.name;
  updateScreen();
  msg.textContent=myPet.name+"來到你家了！";

  // 藏起選寵物區，顯示遊戲區
  setupArea.style.display="none";
  gameArea.style.display="block";

  // 每 3 秒（3000 毫秒）時間經過一次，數值下降並更新畫面
  setInterval(function(){
    myPet.tick();
    updateScreen();
  }, 3000);
});
feedbtn.addEventListener("click", function(){
  let say=myPet.feed()
  msg.textContent=say
  updateScreen();
});
play.addEventListener("click", function(){
  let say=myPet.play()
  msg.textContent=say
  updateScreen();
});
