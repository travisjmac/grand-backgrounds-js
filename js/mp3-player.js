// Grand Music Player JS — a local file player with one reusable audio element.
window.GrandMusicPlayer = function({ audio = new Audio(), target } = {}) {
  audio.controls = true;
  let url = null;

  function clear() {
    if (!url) return;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    URL.revokeObjectURL(url);
    url = null;
  }

  async function play(file) {
    const next = URL.createObjectURL(file);
    clear();
    url = next;
    audio.src = next;
    try {
      await audio.play();
    } catch (error) {
      // A new selection or a switch to the demo can interrupt an earlier play().
      if (url !== next) return false;
      if (error.name !== 'NotAllowedError') clear();
      throw error;
    }
    return url === next;
  }

  if (target) {
    const picker = document.createElement('input');
    picker.type = 'file';
    picker.accept = 'audio/mpeg,.mp3,audio/*';
    picker.hidden = true;
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'Open MP3';
    open.addEventListener('click', () => picker.click());
    const status = document.createElement('output');
    status.textContent = 'Choose a song from your device.';
    target.append(open, picker, status, audio);

    picker.addEventListener('change', async () => {
      const [file] = picker.files;
      picker.value = '';
      if (!file) return;
      status.textContent = file.name;
      try {
        await play(file);
      } catch (error) {
        status.textContent = error.name === 'NotAllowedError'
          ? 'Press Play to start the song.'
          : 'This file could not be played. Choose another song.';
      }
    });
  }

  return { audio, play, clear };
};
