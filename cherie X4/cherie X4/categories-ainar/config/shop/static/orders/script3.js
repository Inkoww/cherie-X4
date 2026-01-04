console.log('SCRIPT CONNECTED');
const methods = document.querySelectorAll('.method');
const cardForm = document.querySelector('.card-form');
const altForm = document.querySelector('.alt-form');

methods.forEach(method => {
  method.addEventListener('click', () => {
    methods.forEach(m => m.classList.remove('active'));
    method.classList.add('active');

    const type = method.dataset.method;

    if (type === 'card') {
      cardForm.classList.remove('hidden');
      altForm.classList.add('hidden');
    } else {
      cardForm.classList.add('hidden');
      altForm.classList.remove('hidden');
    }
  });
});
