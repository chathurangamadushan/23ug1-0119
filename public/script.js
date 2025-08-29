async function refresh() {
  try {
    const res = await fetch('/api/status');
    const data = await res.json();
    document.getElementById('status').textContent = data.ok ? 'Connected' : 'Error';
    document.getElementById('count').textContent = data.count ?? 0;
  } catch (e) {
    document.getElementById('status').textContent = 'Error';
  }
}

document.getElementById('visitBtn').addEventListener('click', async () => {
  try {
    const res = await fetch('/api/visit', { method: 'POST' });
    const data = await res.json();
    if (data.ok) {
      document.getElementById('count').textContent = data.count;
    }
  } catch {}
});

refresh();
