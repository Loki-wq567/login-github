function showForm(e, id) {
  document.querySelectorAll('.form-content, .tab-btn')
    .forEach(el => el.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  e.currentTarget.classList.add('active');
}

function togglePassword(_, id) {
  const input = document.getElementById(id);
  input.type = input.type === 'password' ? 'text' : 'password';
}

