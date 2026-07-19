// Topic chip toggle
  document.getElementById('topicChips').addEventListener('click', e => {
    if (!e.target.classList.contains('topic-chip')) return;
    document.querySelectorAll('.topic-chip').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
  });

  // Send handler
  function handleSend() {
    const fname = document.getElementById('fname').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg   = document.getElementById('msg').value.trim();

    if (!fname || !email || !msg) {
      // Shake the empty fields
      [['fname', fname], ['email', email], ['msg', msg]].forEach(([id, val]) => {
        if (!val) {
          const el = document.getElementById(id);
          el.style.borderColor = '#e17055';
          el.style.boxShadow = '0 0 0 3px rgba(225,112,85,0.15)';
          setTimeout(() => { el.style.borderColor = ''; el.style.boxShadow = ''; }, 1800);
        }
      });
      return;
    }

    document.getElementById('successOverlay').classList.add('show');
  }

  function resetForm() {
    document.getElementById('successOverlay').classList.remove('show');
    document.getElementById('fname').value = '';
    document.getElementById('lname').value = '';
    document.getElementById('email').value = '';
    document.getElementById('msg').value = '';
    document.querySelectorAll('.topic-chip').forEach((c, i) => c.classList.toggle('active', i === 0));
  }