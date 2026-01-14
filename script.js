const audioPlayer = document.getElementById("audioPlayer");
const nowPlaying = document.getElementById("nowPlaying");
const tracks = document.querySelectorAll(".track");

tracks.forEach(track => {
  track.addEventListener("click", () => {
    tracks.forEach(t => t.classList.remove("active"));
    track.classList.add("active");

    audioPlayer.src = track.dataset.src;
    audioPlayer.play();
    nowPlaying.textContent = "Now Playing: " + track.textContent;
  });
});
