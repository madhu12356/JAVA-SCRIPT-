const likeBtn = document.getElementById("likeBtn");
const reelImage = document.getElementById("reelImage");
const commentBtn = document.getElementById("commentBtn");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const sendComment = document.getElementById("sendComment");
const commentInput = document.getElementById("commentInput");
const popupComments = document.getElementById("popupComments");

// FOLLOW BUTTON
const followBtn = document.getElementById("followBtn");
let following = false;

// FOLLOW TOGGLE
followBtn.addEventListener("click", () => {
  following = !following;
  if (following) {
    followBtn.textContent = "Following";
    followBtn.classList.add("following");
  } else {
    followBtn.textContent = "Follow";
    followBtn.classList.remove("following");
  }
});

// LIKE + IMAGE CHANGE + BURST
let likes = 0;
let liked =false1;

likeBtn.addEventListener("click", () => {
  liked = !liked;
  likeBtn.textContent = liked ? "💖" : "❤️";

  // IMAGE CHANGE
  reelImage.src = liked
    ? "https://i.pinimg.com/originals/ef/c3/b1/efc3b1b5ee38120ff18d5d27032c5462.jpg"
    : "https://i.pinimg.com/originals/59/45/ef/5945efa4016217a7ec072ffbb1f21f71.jpg";

  // LIKE COUNT UPDATE
  if (liked) {
    likes++;
  } else {
    likes = Math.max(0, likes - 1);
  }
  document.getElementById("likeCount").textContent = `${likes} Likes`;

  heartBurst();
});

function heartBurst() {
  const heart = document.createElement("div");
  heart.className = "burst";
  heart.textContent = "💖";
  document.querySelector(".media").appendChild(heart);

  setTimeout(() => {
    heart.style.opacity = "1";
    heart.style.transform = "translate(-50%, -50%) scale(1)";
  }, 10);

  setTimeout(() => heart.remove(), 600);
}

// POPUP OPEN
commentBtn.onclick = () => {
  popup.classList.add("active");
};

// POPUP CLOSE
closePopup.onclick = () => {
  popup.classList.remove("active");
};

// ADD COMMENT with PROFILE + REPLY
sendComment.onclick = () => {
  const text = commentInput.value.trim();
  if(text === "") return;

  const div = document.createElement("div");
  div.className = "comment-box";

  div.innerHTML = `
    <img class="c-avatar" 
      src="https://i.pinimg.com/originals/59/45/ef/5945efa4016217a7ec072ffbb1f21f71.jpg" />

    <div class="c-content">
      <div class="c-name">madhavi</div>
      <div class="c-text">${text}</div>
      <div class="c-actions">Reply</div>
    </div>
  `;

  popupComments.appendChild(div);
  commentInput.value = "";
  popupComments.scrollTop = popupComments.scrollHeight;
};
