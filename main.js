// HTML থেকে element ধরছি
const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");

const songSlider = document.getElementById("slider-song");

const playpauseButton = document.getElementById("playpause-song");
const prevSongButton = document.getElementById("prev-song");
const nextSongButton = document.getElementById("next-song");

// এটি একটি Array যার ভেতরে অনেকগুলো Object আছে
const songs = [ 
    {   // Folder image: "./assets/images/album-art1.jpg",
        image: "./1.jpg",        
        name: "Deck The Halls",
        artist: "John Parry",
        audio: "./deck-the-halls.mp3"
    },
    {
        image: "./2.jpg",
        name: "Jingle Bells",
        artist: "James Lord Pierpont",
        audio: "./jingle-bells.mp3"
    },
    {
        image: "./3.png",
        name: "Joy To The World",
        artist: "Isaac Watts",
        audio: "./joy-to-the-world.mp3",
    },
];
// JavaScript দিয়ে audio বানানো
const audio = document.createElement("audio");
let currentSongIndex = 0; // track করার জন্য

updateSong(); 

prevSongButton.addEventListener("click", function() {
    if (currentSongIndex == 0) {
        return; // প্রথম গান হলে আর পেছনে যাবে না
    }
    currentSongIndex--;
    updateSong();
});

nextSongButton.addEventListener("click", function() {
    if (currentSongIndex == songs.length - 1) {
        return; // শেষ গান হলে আর সামনে যাবে না
    }
    currentSongIndex++;
    updateSong();
});

playpauseButton.addEventListener("click", function() {
    if (!audio.paused) {
        audio.pause();
    }
    else {
        audio.play();
    }
});


function updateSong() {
    const song = songs[currentSongIndex];
    // HTML এ তথ্য বসানো
    songImage.src = song.image;
    songName.innerText = song.name;
    songArtist.innerText = song.artist;
 // নতুন audio load
    audio.src = song.audio;
    audio.onloadedmetadata = function() {
        songSlider.value = 0;
        songSlider.max = audio.duration;
    };
}

songSlider.addEventListener("change", function() {
    audio.currentTime = songSlider.value;
})

function moveSlider() {
    songSlider.value = audio.currentTime;
};

setInterval(moveSlider, 1000);


