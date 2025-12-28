
let roll = [
    {
         ismuted:true,
    username:"pratul",
      video:"./video.mp3.mp4"  ,
      likecount: 2456,
      isfollowed: true,
      isliked:true,
      sharecount:567,
      Commentcount: 564,
      Image :"img2.png"
    },
     {
    username:"Rohit",
      video:"./video2.mp3.mp4"  ,
      likecount: 456,
      isfollowed: false,
      isliked:true,
      sharecount:567,
      Commentcount: 564,
      Image :"hit.png"
    },
     {
         ismuted:true,
    username:"Arjun",
      video:"./video3.mp3.mp4" ,
      likecount: 5456,
      isfollowed: true,
      isliked:false,
      sharecount:567,
      Commentcount: 64,
      Image :"sare.png"
    },
     {
         ismuted:true,
    username:"Raj kumar",
      video:"./6003986-uhd_2160_3840_30fps.mp4"  ,
      likecount: 245,
      isfollowed: false,
      isliked:true,
      sharecount:167,
      Commentcount: 534,
      Image :"img2.png"
    },
     {
        ismuted:true,
       username:"pratul",
      video:"./video.mp3.mp4"  ,
      likecount: 2156,
      isfollowed: false,
      isliked:false,
      sharecount:367,
      Commentcount: 164,
      Image :"sare.png"
    },
     {
        ismuted: true,
       username:"Rajesh",
      video:"./video2.mp3.mp4"  ,
      likecount: 5456,
      isfollowed: true,
      isliked:true,
      sharecount:57,
      Commentcount: 64,
      Image :"hit.png"
    },
     {
        ismuted:false,
    username:"Keshav",
      video:"./video3.mp3.mp4"  ,
      likecount: 246,
      isfollowed: true,
      isliked:false,
      sharecount:17,
      Commentcount: 44,
      Image :"img2.png"
    }
]
let allrell = document.querySelector(".all-rell")

function adddata(){
    let sum = "";
roll.forEach(function(val,idx){
   sum = sum + `  <div class="rell">
                 <video autoplay loop muted class="main-vid" src="${val.video}"></video>
                    <div id="${idx}" class="muted">
            ${val.ismuted?'<i class="ri-volume-up-line"></i>':'<i class="ri-volume-mute-line"></i>'}
        </div>
                
                <div class="bottom">
                    <div class="user">
                       <img src="${val.Image}" alt="">
                       <h4>${val.username}</h4>
                       <button id="${idx}" class="btn">${val.isfollowed?"follow":"Unfollow"}</button>
                    </div>
                    <h3> E-commerce change: Adapting to the future #shorts</h3>
                </div>
                <div class="right">
                <div id ="${idx}"  class="like">
               <h4> ${val.isliked?'<i class="ri-heart-fill love"></i>':'<i class="ri-heart-line"></i>'}<h4>
                <p>${val.likecount}</p>
                </div>
                <div class="comment">
                    <i class="ri-message-2-line"></i>
                    <p>${val.Commentcount}</p>
                </div>
                <div class="share">
                    <i class="ri-share-forward-line"></i>
                    <p>${val.sharecount}</p>
                </div>
                <div class="menu">
                    <i class="ri-more-2-fill"></i>
                </div>
                </div>
            </div>`
})
allrell.innerHTML = sum
}



adddata()

allrell.addEventListener("click", function(dets){

  if(dets.target.className === "like"){
if(!roll[dets.target.id].isliked){
     roll[dets.target.id].likecount++
      roll[dets.target.id].isliked  = true
}
else{
   roll[dets.target.id].likecount--
      roll[dets.target.id].isliked  = false  
}
}
adddata()
    if(dets.target.className == "btn"){
        if(!roll[dets.target.id].isfollowed){
            roll[dets.target.id].isfollowed = true
        }
        else{
            roll[dets.target.id].isfollowed = false
        }
    }
    

 adddata()

       if(dets.target.className === "muted"){
        if(!roll[dets.target.id].ismuted){
            roll[dets.target.id].ismuted = true
        }
        else{
            roll[dets.target.id].ismuted = false
        }
       }
       adddata()
})
