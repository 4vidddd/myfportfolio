const form = document.getElementById('contactForm');
const status = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  try {
    const res = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (res.ok) {
      status.style.color = '#0f0';
      status.textContent = 'Message sent successfully ✅';
      form.reset();
    } else {
      status.style.color = '#f00';
      status.textContent = data.error || 'Error sending message ❌';
    }
  } catch (err) {
    status.style.color = '#f00';
    status.textContent = 'Server error ❌';
  }
});const form = document.getElementById('contactForm');
const status = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  try {
    const res = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (res.ok) {
      status.style.color = '#0f0';
      status.textContent = 'Message sent successfully ✅';
      form.reset();
    } else {
      status.style.color = '#f00';
      status.textContent = data.error || 'Error sending message ❌';
    }
  } catch (err) {
    status.style.color = '#f00';
    status.textContent = 'Server error ❌';
  }
});
