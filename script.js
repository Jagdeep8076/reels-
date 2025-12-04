const reels = [
  {

    username: "Jass_punjab",
    likeCount: "2000",
    isMuted: true,
    isliked: false,
    commentCount: "499",
    caption: 'Never fold, Never back down"',
    video: "./Reels-data/1.mp4.mp4",  
    userProfile: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=1000&auto=format&fit=crop&q=60",
    shareCount: "49",
    isFollowed: true
  },
  {

    username: "Immirzaah",
    likeCount: "7069",
     isMuted: true,
     isliked: true,
    commentCount: "789",
    caption: "Me with Who",
    video: "./Reels-data/2.mp4.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=1000&auto=format&fit=crop&q=60",
    shareCount: "99",
    isFollowed: false
  },
  {
    username: "Real_HISTORY200k",
    likeCount: "6009",
     isMuted: true,
     isliked: false,
    commentCount: "699",
    caption: 'Top 10 Sad Songs"',
    video: "./Reels-data/3.mp4.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=1000&auto=format&fit=crop&q=60",
    shareCount: "69",
    isFollowed: true
  },
  {
    isMuted: true,
    username: "suraimmu",
    isMuted: true,
    likeCount: "7000",
     isliked: true,
    commentCount: "899",
    caption: "Midoriya~king",
    video: "./Reels-data/4.mp4.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=1000&auto=format&fit=crop&q=60",
    shareCount: "89",
    isFollowed: false
  },
  {
    username: "Clips",
    likeCount: "5000",
    isMuted: true,
     isliked: false,
    commentCount: "890",
    caption: "When you realize you are just a side character in everyone's life",
    video: "./Reels-data/5.mp4.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=1000&auto=format&fit=crop&q=60",
    shareCount: "99",
    isFollowed: true
  },
  {
    username: "Husan.life",
    likeCount: "1000",
    isMuted: true,
       isliked: true,
    commentCount: "992",
    caption: "Find Peace in Golden Days of Punjab",
    video: "./Reels-data/6.mp4.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=1000&auto=format&fit=crop&q=60",
    shareCount: "150",
    isFollowed: true
  }
];

var allReels = document.querySelector(".all-reels");


function addData (){
  var sum = '';
reels.forEach(function(elem, idx){   

    sum += `
     <div class="reel">
       <video class="main-video" loop autoplay ${elem.isMuted ? "muted" : ""} src="${elem.video}"></video>

       
<div class="mute" id=${idx}>
                <i class="ri-volume-mute-line">
                </i></div>
        <div class="bottom">
            <div class="user">
                <img src="${elem.userProfile}" alt="">
                <h4>${elem.username}</h4>
                <button class="follow-btn" data-id="${idx}">
  ${elem.isFollowed ? "Unfollow" : "Follow"}
</button>
            </div>
            <h3>${elem.caption}</h3>
        </div>

        <div class="right">
            <div id="${idx}" class="like">
                <h4 class="like-icon">
        ${elem.isliked 
            ? '<i class="ri-heart-fill love"></i>' 
            : '<i class="ri-heart-3-line"></i>'}
    </h4>

                <h6>${elem.likeCount}</h6>
            </div>

            <div class="comment">
                <h4 class="comment-icon"><i class="ri-chat-ai-3-line"></i></h4>
                <h6>${elem.commentCount}</h6>
            </div>

            <div class="share">
                <h4 class="share-icon"><i class="ri-send-plane-fill"></i></h4>
                <h6>${elem.shareCount}</h6>
            </div>
        </div>
     </div>
    `;
});

allReels.innerHTML = sum;
}
addData();


allReels.addEventListener("click", function (e) {

  let likeBox = e.target.closest(".like");
  if (likeBox) {
    let id = likeBox.id;

    reels[id].isliked = !reels[id].isliked;
    reels[id].likeCount = reels[id].isliked
      ? Number(reels[id].likeCount) + 1
      : Number(reels[id].likeCount) - 1;

    addData();
    return;
  }

  if (e.target.classList.contains("follow-btn")) {
    let id = e.target.dataset.id;

    reels[id].isFollowed = !reels[id].isFollowed;

    addData();
    return;
  }

let reelDiv = e.target.closest(".reel");
  if (reelDiv) {
    let id = [...allReels.children].indexOf(reelDiv);

    reels[id].isMuted = !reels[id].isMuted;

    addData();

    setTimeout(() => {
      let video = document.querySelectorAll(".main-video")[id];
      video.muted = reels[id].isMuted;
      video.play();
    }, 30);

    return;
  }
});