
  const form = document.getElementById('todoForm');
  const input = document.getElementById('taskInput');
  const list = document.getElementById('tasks');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const li = document.createElement('li');
    li.textContent = input.value;
    li.addEventListener('click', () => li.classList.toggle('checked'));
    list.appendChild(li);
    input.value = "";
  });
