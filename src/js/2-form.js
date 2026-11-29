const formData = { email: '', message: '' };
const form = document.querySelector('.feedback-form');
const localStorageKey = 'feedback-form-state';
const localStorageJSON = localStorage.getItem(localStorageKey);

if (localStorageJSON !== null) {
  const localStorageObject = JSON.parse(localStorageJSON);
  formData.email = localStorageObject.email;
  formData.message = localStorageObject.message;
  form.querySelector('input[name="email"]').value = formData.email;
  form.querySelector('textarea[name="message"]').value = formData.message;
}

form.addEventListener('input', e => {
  const value = e.target.value.trim();

  if (e.target.name === 'email') {
    formData.email = value;
  } else if (e.target.name === 'message') {
    formData.message = value;
  }

  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});

form.addEventListener('submit', e => {
  e.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
  } else {
    console.log(formData);
    localStorage.removeItem(localStorageKey);
    formData.email = '';
    formData.message = '';
    e.currentTarget.reset();
  }
});
