async function showNotes() {
  const path = new URLSearchParams(location.search).get('file');
  if (!/^cases\/[a-z\d_-]+\.md$/i.test(path)) throw new Error();
  const response = await fetch(path);
  if (!response.ok) throw new Error();
  for (const line of (await response.text()).split(/\r?\n/).filter(Boolean)) {
    const heading = /^(#{1,3}) (.+)/.exec(line);
    const el = document.createElement(heading ? 'h' + heading[1].length : 'p');
    el.textContent = heading ? heading[2] : line;
    document.querySelector('#notes').append(el);
  }
}
showNotes().catch(() => { document.querySelector('#notes').textContent = 'These project notes are unavailable.'; });
