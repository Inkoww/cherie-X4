function goToPayment() {
    window.location.href = 'payment.html';
  }

document.addEventListener('DOMContentLoaded', () => {

  const editBtn = document.getElementById('editProfileBtn');
  const modal = document.getElementById('accountModal');
  const closeBtn = document.getElementById('closeModal');
  const saveBtn = document.getElementById('saveProfile');

  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const country = document.getElementById('country');
  const city = document.getElementById('city');

  editBtn.addEventListener('click', () => {
    modal.classList.add('active');
    loadProfileData();
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  saveBtn.addEventListener('click', () => {
    const profileData = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      country: country.value.trim(),
      city: city.value.trim()
    };

    localStorage.setItem('profileData', JSON.stringify(profileData));
    updateProfileUI();
    modal.classList.remove('active');
  });

  function loadProfileData() {
    const data = JSON.parse(localStorage.getItem('profileData'));
    if (!data) return;

    firstName.value = data.firstName || '';
    lastName.value = data.lastName || '';
    email.value = data.email || '';
    phone.value = data.phone || '';
    country.value = data.country || '';
    city.value = data.city || '';
  }

  function updateProfileUI() {
  const data = JSON.parse(localStorage.getItem('profileData'));
  if (!data) return;

  const name = document.getElementById('profileName');
  const emailEl = document.getElementById('profileEmail');
  const phoneEl = document.getElementById('profilePhone');
  const locationEl = document.getElementById('profileLocation');

  if (name) name.textContent = `${data.firstName} ${data.lastName}`;
  if (emailEl) emailEl.textContent = data.email;
  if (phoneEl) phoneEl.textContent = data.phone;
  if (locationEl) locationEl.textContent = `${data.country}, ${data.city}`;
}
  updateProfileUI();

});

document.addEventListener('DOMContentLoaded', () => {

  document.querySelectorAll('.product-main').forEach(card => {

    const productId = card.dataset.id;
    const price = parseInt(card.dataset.price);
    const qtyEl = card.querySelector('.qty-value');
    const totalEl = card.querySelector('.item-total');

    card.querySelector('.qty-plus').addEventListener('click', () => {
      sendAction('plus');
    });

    card.querySelector('.qty-minus').addEventListener('click', () => {
      sendAction('minus');
    });

    card.querySelector('.remove-btn').addEventListener('click', () => {
      fetch('/users/remove-from-cart/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCSRF()
        },
        body: JSON.stringify({ product_id: productId })
      }).then(() => card.remove());
    });

    function sendAction(action) {

      fetch('/users/update-cart/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCSRF()
        },
        body: JSON.stringify({
          product_id: productId,
          action: action
        })
      });

      let qty = parseInt(qtyEl.textContent);
      qty = action === 'plus' ? qty + 1 : qty - 1;
      if (qty < 1) return;

      qtyEl.textContent = qty;
      totalEl.textContent = qty * price;
    }

  });

});

function getCSRF() {
  return document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute('content');
}

document.addEventListener('DOMContentLoaded', () => {
  const confirmBtn = document.getElementById('confirmBtn');

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      window.location.href = '/orders/payment/';
    });
  }
});
