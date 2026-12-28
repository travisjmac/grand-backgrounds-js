// Native dialog supplies keyboard focus containment, Escape, and focus restoration.
const dialog = document.querySelector('#wall-source-dialog');
document.querySelector('#open-wall-source').addEventListener('click', () => dialog.showModal());
document.querySelector('#close-wall-source').addEventListener('click', () => dialog.close());

// Fetch the real source only when the reader expands a file. Insert it as plain
// text, never HTML or executable code. A failed request can be retried on reopen.
document.querySelectorAll('.wall-source-file').forEach(details => {
  let loading = false, loaded = false;
  details.addEventListener('toggle', async () => {
    if (!details.open || loading || loaded) return;
    loading = true;
    const code = details.querySelector('code');
    code.textContent = 'Loading source…';
    try {
      const response = await fetch(details.dataset.source, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      code.textContent = await response.text();
      loaded = true;
    } catch {
      code.textContent = 'Source could not load. Close and reopen this section to retry, or use the download link.';
    } finally {
      loading = false;
    }
  });
});
