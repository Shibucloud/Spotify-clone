console.log("Welcome to Spotify");
// Initial variables
let songIndex=0;
let audioElement=new Audio('songs/1.mp3');
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');
let songItems= Array.from(document.getElementsByClassName('songItem'));
let masterSongName=document.getElementById('masterSongName');


let songs=[
    { songName:"tere-hawale",filePath:"songs/1.mp3",coverPath:"covers/1.jpg"},
    { songName:"tose-naina",filePath:"songs/2.mp3",coverPath:"covers/2.jpg"},
    { songName:"Chal wha jaate hai",filePath:"songs/3.mp3",coverPath:"covers/3.jpg"},
    { songName:"sang rhiyo",filePath:"songs/4.mp3",coverPath:"covers/4.jpg"},
    { songName:"sanu-ik-pal-chain",filePath:"songs/5.mp3",coverPath:"covers/5.jpg"},
    { songName:"naina",filePath:"songs/6.mp3",coverPath:"covers/6.jpg"},
    { songName:"Khamoshiyan",filePath:"songs/7.mp3",coverPath:"covers/7.jpg"},
    { songName:"sun-mere-humsafar",filePath:"songs/8.mp3",coverPath:"covers/8.jpg"},
]
songItems.forEach((element,i)=>{
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName;
});
// Listen to events
// Handle Play Pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
         masterPlay.classList.add('fa-circle-pause');
         gif.style.opacity=1;

    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
         masterPlay.classList.add('fa-circle-play');
                  gif.style.opacity=0;

    }
})
audioElement.addEventListener('timeupdate' ,()=>{
    
    // update seekbar
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    
    myProgressBar.value=progress;
})
myProgressBar.addEventListener('input',()=>{
    audioElement.currentTime=(myProgressBar.value * audioElement.duration)/100;
})
const makeAllPlays=()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
          element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
       
        
    })

}
Array.from(document.getElementsByClassName("songItemPlay")).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeAllPlays();
        songIndexindex=parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src=`songs/${songIndexindex+1}.mp3`;
              masterSongName.innerHTML=songs[songIndex].songName;

        audioElement.currentTime=0;
        audioElement.play();
        gif.style.opacity=1;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');

    })

})
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=songs.length-1){
        songIndex=0;
    }
    else{
    songIndex +=1;}
      audioElement.src=`songs/${songIndex+1}.mp3`;
            masterSongName.innerHTML=songs[songIndex].songName;

        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');

})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex=songs.length-1;
    }
    else{
    songIndex -=1;}
      audioElement.src=`songs/${songIndex+1}.mp3`;
      masterSongName.innerHTML=songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');

})
Array.from (document.getElementsByClassName("songItemPlay")).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        let clickedIndex=parseInt(e.target.id);
        if(songIndex===clickedIndex && !audioElement.paused){
            audioElement.pause();
            e.target.classList.remove('fa-pause-circle');
            e.target.classList.add('fa-play-circle');
            masterPlay.classList.remove('fa-pause-circle');
             masterPlay.classList.add('fa-play-circle');
             gif.style.opacity=0;


        }
    //        else if (songIndex === clickedIndex && audioElement.paused) {
    //   audioElement.play();
    //   e.target.classList.remove("fa-play-circle");
    //   e.target.classList.add("fa-pause-circle");
    //   masterPlay.classList.remove("fa-play-circle");
    //   masterPlay.classList.add("fa-pause-circle");
    //   gif.style.opacity = 1;
    // }
        else{
            makeAllPlays();
            songIndex=clickedIndex;
            e.target.classList.remove('fa-play-circle');
            e.target.classList.add('fa-pause-circle');
            audioElement.src=`songs/${songIndex+1}.mp3`;
            masterSongName.innerHTML=songs[songIndex].songName;
            audioElement.currentTime=0;
            audioElement.play();
            gif.style.opacity=1;
            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');
        }

    })
})

