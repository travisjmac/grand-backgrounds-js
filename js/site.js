const current = document.body.dataset.sitePage || 'home';
const nav = document.createElement('nav');
nav.className = 'section-nav'; nav.setAttribute('aria-label', 'Documentation sections');
for (const [key, label, href] of [['home','Start','index.html'],['guide','Guide','detailed-config-guide.html'],['workbench','Workbench','playground.html']]) {
  const link = document.createElement('a'); link.textContent = label; link.href = href;
  if (key === current) link.setAttribute('aria-current', 'page');
  nav.append(link);
}
const projects = document.createElement('nav');
projects.className = 'project-switcher'; projects.setAttribute('aria-label', 'Grand projects');
projects.innerHTML = '<a href="https://travisjmac.github.io/grand-fireworks-js/">Grand Fireworks JS</a><span aria-hidden="true">·</span><a href="index.html" aria-current="true">Grand Backgrounds JS</a>';
document.body.prepend(nav); nav.after(projects);

export async function copyText(text, button, success = 'Copied') {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const dialog = document.createElement('dialog'); dialog.className = 'dialog';
    const heading = document.createElement('h2'); heading.textContent = 'Copy manually';
    const description = document.createElement('p'); description.textContent = 'Select and copy the text below.';
    const field = document.createElement('textarea'); field.readOnly = true; field.value = text;
    field.setAttribute('aria-label', 'Text to copy'); field.style.cssText = 'width:100%;min-height:220px;background:#070816;color:#edf1fb;padding:12px';
    const close = document.createElement('button'); close.textContent = 'Done'; close.className = 'button';
    close.addEventListener('click', () => dialog.close()); dialog.addEventListener('close', () => dialog.remove(), { once: true });
    dialog.append(heading,description,field,close); document.body.append(dialog); dialog.showModal(); field.select();
    return;
  }
  if (button) { const before = button.textContent; button.textContent = success; setTimeout(() => { button.textContent = before; }, 1600); }
}
document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', () => {
  const code = document.querySelector(button.dataset.copy);
  if (code) copyText(code.textContent, button);
}));
