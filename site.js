// Keep native disclosures when scripting is disabled.
for (const group of document.querySelectorAll('.resources')) {
  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.append(group.querySelector('span'), group.querySelector('a'));
  group.prepend(controls);
  for (const details of group.querySelectorAll('details')) {
    const summary = details.querySelector('summary');
    const panel = summary.nextElementSibling;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = summary.textContent;
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-expanded', 'false');
    const title = group.closest('.publication').querySelector('h3').textContent;
    button.setAttribute('aria-label', summary.textContent + ' ' + title);
    panel.hidden = true;
    details.replaceWith(panel);
    controls.append(button);
    button.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    });
  }
}

window.addEventListener('load', () => {
  const [navigation] = performance.getEntriesByType('navigation');
  if (!navigation || location.protocol === 'file:') return;
  const entries = [navigation, ...performance.getEntriesByType('resource')]
    .filter(entry => new URL(entry.name).origin === location.origin);
  const bytes = entries.reduce((sum, entry) => sum + entry.transferSize, 0);
  if (!Number.isFinite(bytes)) return;
  const stats = document.querySelector('.load-stats');
  stats.textContent = (bytes / 1024).toFixed(1) + ' KiB transferred · ' +
    entries.length + ' resources · ' + Math.round(navigation.domContentLoadedEventEnd) + ' ms to DOM ready';
  stats.closest("footer").hidden = false;
});
