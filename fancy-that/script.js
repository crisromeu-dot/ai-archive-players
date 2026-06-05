const audio = document.getElementById('audio');
const toggle = document.querySelector('.player__toggle');
const playIcon = document.querySelector('.player__icon--play');
const pauseIcon = document.querySelector('.player__icon--pause');
const progress = document.getElementById('progress');

function setPlaying(isPlaying) {
  playIcon.hidden = isPlaying;
  pauseIcon.hidden = !isPlaying;
  toggle.setAttribute('aria-pressed', String(isPlaying));
  toggle.setAttribute('aria-label', isPlaying ? 'Pause Fancy That' : 'Play Fancy That');
}

function syncProgress() {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const percentage = (audio.currentTime / audio.duration) * 100;
  progress.value = percentage;
  progress.setAttribute('aria-valuenow', percentage.toFixed(2));
}

toggle.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      console.error('Audio playback could not start:', error);
    }
  } else {
    audio.pause();
  }
});

audio.addEventListener('play', () => setPlaying(true));
audio.addEventListener('pause', () => setPlaying(false));
audio.addEventListener('ended', () => {
  audio.currentTime = 0;
  syncProgress();
  setPlaying(false);
});
audio.addEventListener('timeupdate', syncProgress);
audio.addEventListener('loadedmetadata', syncProgress);

progress.addEventListener('input', () => {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  progress.setAttribute('aria-valuenow', Number(progress.value).toFixed(2));
});
