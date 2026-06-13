async function submitWaitlist(emailInput, messageEl) {
  const email = emailInput.value.trim();
  messageEl.textContent = '';
  messageEl.classList.remove('error');

  try {
    const res = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (!res.ok) {
      messageEl.textContent = data.error || 'Something went wrong. Please try again.';
      messageEl.classList.add('error');
      return;
    }

    messageEl.textContent = data.message;
    emailInput.value = '';
    refreshCount();
  } catch (err) {
    messageEl.textContent = 'Network error. Please try again.';
    messageEl.classList.add('error');
  }
}

async function refreshCount() {
  try {
    const res = await fetch('/api/waitlist/count');
    const data = await res.json();
    const countEl = document.getElementById('waitlist-count');
    if (countEl) countEl.textContent = data.count;
  } catch (err) {
    // ignore
  }
}

document.getElementById('waitlist-form').addEventListener('submit', (e) => {
  e.preventDefault();
  submitWaitlist(document.getElementById('email'), document.getElementById('form-message'));
});

document.getElementById('waitlist-form-2').addEventListener('submit', (e) => {
  e.preventDefault();
  submitWaitlist(document.getElementById('email-2'), document.getElementById('form-message-2'));
});

refreshCount();
