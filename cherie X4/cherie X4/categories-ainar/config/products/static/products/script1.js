document.addEventListener('DOMContentLoaded', () => {

  const showBtn = document.getElementById('showInModel'); 
  const modal = document.getElementById('modelModal');    
  const closeBtn = document.getElementById('closeModel'); 

  if (showBtn) {
    showBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active'); 
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation(); 
      modal.classList.remove('active'); 
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) { 
      modal.classList.remove('active'); 
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {

  /* =========================
     MODAL (SHOW IN MODEL)
  ========================== */
  const showBtn = document.getElementById('showInModel');
  const modal = document.getElementById('modelModal');
  const closeBtn = document.getElementById('closeModel');

  if (showBtn && modal) {
    showBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  /* =========================
     SIZE SELECT
  ========================== */
  const sizes = document.querySelectorAll('.sizes span');

  sizes.forEach(size => {
    size.addEventListener('click', () => {
      sizes.forEach(s => s.classList.remove('active'));
      size.classList.add('active');
    });
  });

  /* =========================
     ADD TO CART
  ========================== */
  const addToCartBtn = document.querySelector('.btn.primary');

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {

      if (addToCartBtn.classList.contains('clicked')) return;

      const productId = addToCartBtn.dataset.productId;
      const activeSize = document.querySelector('.sizes span.active');
      const size = activeSize ? activeSize.textContent : '';

      fetch('/users/add-to-cart/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCSRFToken()
        },
        body: JSON.stringify({
          product_id: productId,
          size: size
        })
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('CSRF or network error');
        }
        return response.json();
      })
      .then(data => {
        if (data.success) {
          addToCartBtn.textContent = 'ADDED!';
          addToCartBtn.classList.add('clicked');
        }
      })
      .catch(err => {
        console.error('Add to cart error:', err);
      });

    });
  }

  /* =========================
     ACCORDION
  ========================== */
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;

    header.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });

});


/* =========================
   CSRF FROM META
========================== */
function getCSRFToken() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.getAttribute('content') : '';
}
