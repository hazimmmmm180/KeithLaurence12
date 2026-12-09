var SONG_TITLE = "My Way";
var SONG_FILE  = "music/MyWay.mp3";

function updateClock() {
  var now = new Date();                     

  document.getElementById("time").textContent = now.toLocaleTimeString();

  document.getElementById("date").textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

updateClock();                   
setInterval(updateClock, 1000);   

(function () {

  var bar = document.createElement("div");
  bar.className = "music-bar";

  var label = document.createElement("span");
  label.textContent = "🎵 " + SONG_TITLE;

  var audio = document.createElement("audio");
  audio.controls = true;
  audio.loop = true;             
  audio.src = SONG_FILE;

  bar.appendChild(label);
  bar.appendChild(audio);
  document.body.appendChild(bar);

  var KEY = "musicState";         
  var leaving = false;            

  
  function save() {
    if (leaving) { return; }
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        file: SONG_FILE,
        time: audio.currentTime,
        playing: !audio.paused,
        volume: audio.volume
      }));
    } catch (e) {}
  }

  var saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}

  if (saved && saved.file === SONG_FILE) {
    audio.volume = saved.volume;
    audio.addEventListener("loadedmetadata", function () {
      audio.currentTime = saved.time || 0;
    }, { once: true });

    if (saved.playing) {
      audio.play().catch(function () {
        
        document.addEventListener("click", function () { audio.play(); }, { once: true });
      });
    }
  }

  audio.addEventListener("timeupdate", save);
  audio.addEventListener("play", save);
  audio.addEventListener("pause", save);
  audio.addEventListener("volumechange", save);

  window.addEventListener("pagehide", function () { save(); leaving = true; });
})();


document.querySelectorAll(".video-frame").forEach(function (frame) {
  var video = frame.querySelector("video");
  function ready() { frame.classList.remove("empty"); }  
  video.addEventListener("loadedmetadata", ready);
  if (video.readyState >= 1) { ready(); }
});
