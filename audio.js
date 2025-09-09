console.log("i am connected");

// Question 1 variables
const question1 = document.getElementById("question1container")
const yesMusicBtn = document.getElementById("yesMusic")
const noMusicBtn = document.getElementById("noMusic")

// Question 2 variables
const question2 = document.getElementById("question2container")
const kpopBtn = document.getElementById("kpop");
const chillVibesBtn = document.getElementById("chill");
const leagueBtn = document.getElementById("League");

//Question 3 variables
const hiddenOne = document.getElementById("hidden-one")

//Music-card variables
const songTitle = document.getElementById("title");
const songImage = document.getElementById("songimg");
const music = document.getElementById("music"); //actual audio srced
const musicCard = document.querySelector(".music-card")

const playPauseBtn = document.getElementById("playpause");
const playPauseIcon = document.getElementById("playPauseIcon");
const returnBtn = document.getElementById("returnBtn")

//Loop through the background colors 
const colors = ["#acd3daff", "#dba1beff", "#cc87ecff", "#88c8d8ff", "#95ca9eff"];
let i = 0;
//setInterval() is inbuilt method = setInterval(function, milliseconds) 
setInterval(() => {
  document.body.style.backgroundColor = colors[i];
  i = (i + 1) % colors.length; // 0 = (5+1) % length = 5 then it equals to 0 
}, 1000);


//Songs - making a list = ARRAY 
const songs = [`Golden - Huntrix`,`Lofi`,`Warriors - League Of Legends`];
const songGradient = {
  "Golden - Huntrix": "linear-gradient(0deg,rgba(159, 129, 201, 1) 17%, rgba(233, 102, 215, 1) 50%, rgba(240, 202, 34, 1) 100%)",   // gold → orange
  "Lofi": "linear-gradient(0deg,rgba(140, 0, 168, 1) 0%, rgba(237, 187, 226, 1) 100%)",     // sky blue → steel blue
  "Warriors - League Of Legends": "linear-gradient(0deg,rgba(3, 63, 138, 1) 0%, rgba(76, 230, 168, 1) 100%)"       // pink → deep pink
};


//console log here to check arrays/variables match the html elements 
//Question 1 Events + Functions

yesMusicBtn.addEventListener("click", display1stmsg);
noMusicBtn.addEventListener("click", displayNoMsg);

function display1stmsg(){
  musicCard.style.backgroundImage = "linear-gradient(0deg,rgba(140, 182, 23, 1) 0%, rgba(76, 230, 168, 1) 100%)";
  question1.style.display = "none";
  question2.style.display = "block";
};

function displayNoMsg(){
  question1.textContent = "Then why are you here 🤣😂";
}

//Question 2 Events + Functions
kpopBtn.addEventListener("click", ()=> loadSong("Golden - Huntrix")); // arrow functions dont need arguments if all the info required is in the scope and you do not need external info for it 
chillVibesBtn.addEventListener("click",()=> loadSong("Lofi"));
leagueBtn.addEventListener("click", ()=> loadSong("Warriors - League Of Legends"));

//This function will load my music 
function loadSong(songName){
    //we want three things to happen, we want img changed, we want music changed and title
    songTitle.textContent = songName
    music.src = `audio/${songName}.mp3` //from the const music 
    songImage.src = `images/${songName}.jpg`
    musicCard.style.backgroundImage = songGradient[songName] || "white";
   // smooth transition
      hiddenOne.style.display = "block"; // shows my music card
      question2.style.display = "none"; 
      question1.style.display = "none"; 
}

// Play/Pause Event and Function
playPauseBtn.addEventListener("click", playAndPause);

function playAndPause(){
    if(playPauseIcon.classList.contains("fa-play")){
        music.play();
        songImage.style.animationPlayState = "running";
        playPauseIcon.classList.remove("fa-play");
        playPauseIcon.classList.add("fa-pause");
    }else{
        music.pause();
        songImage.style.animationPlayState = "paused";
        playPauseIcon.classList.add("fa-play");
        playPauseIcon.classList.remove("fa-pause");
    }
}

console.log(songs.length);

//Return Event and Function
returnBtn.addEventListener("click", () => {
    hiddenOne.style.display = "none";  // hide song div
    question2.style.display = "block";   // show selection again
    musicCard.style.backgroundImage = "linear-gradient(0deg,rgba(140, 182, 23, 1) 0%, rgba(76, 230, 168, 1) 100%)";
    music.pause();                       // stop music
    progress.value = 0;               // reset time
   //classList not ID as one element can only have 1 id attribute
    playPauseIcon.classList.add("fa-play");
    playPauseIcon.classList.remove("fa-pause"); //also saw a replace insted of add and remove.
    songImage.style.animationPlayState = "paused";
});

///////////////////////////////////////////////////////Extra


//Just wanted a progress bar - most of this was searched via google as most of these are existing events/properties/objects
const progress = document.getElementById("songrange");

// When metadata is loaded, set max value to song duration 

// had to search this one more thoroughly as the loadedmeta data, max.value is from the input range elements and duration adn currenttime belong to audio and video elements

music.addEventListener("loadedmetadata", () => {
  progress.max = music.duration;
  progress.value = 0;
});

// Update progress bar as the song plays //time update also is a existing javascript event 
music.addEventListener("timeupdate", () => {
  progress.value = music.currentTime;
});

// wehn user drags the bar - the musics current time = progress 
progress.addEventListener("input", () => {
  music.currentTime = progress.value;
});

