const form = document.getElementById('add-form');
const input = document.getElementById('item-input');
const shoppingList = document.getElementById('shopping-list');
const toast = document.getElementById('toast');
const closeToastBtn = document.getElementById('close-toast-btn');
let toastTimeout;

// Função para exibir o toast Notification
function showToast() {
  toast.classList.remove('hidden');
  
  // Limpar timeout anterior se o usuário apagar vários itens rapidamente
  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }
  
  // Ocultar automaticamente após 3 segundos
  toastTimeout = setTimeout(() => {
    hideToast();
  }, 3000);
}

// Função para ocultar o toast
function hideToast() {
  toast.classList.add('hidden');
}

// Botão de fechar do toast
closeToastBtn.addEventListener('click', hideToast);

// Adicionar novo item
form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const itemName = input.value.trim();
  
  if (itemName === '') {
    alert('Por favor, digite o nome do item que deseja adicionar.');
    return;
  }
  
  // Criar o elemento da lista (li)
  const li = document.createElement('li');
  
  // Adicionar o HTML interno (checkbox, texto, botão)
  li.innerHTML = `
    <label class="checkbox-container">
      <input type="checkbox">
      <span class="checkmark"></span>
      <span class="item-text">${itemName}</span>
    </label>
    <button class="delete-btn" aria-label="Remover item">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      </svg>
    </button>
  `;
  
  // Adicionar o novo item ao começo da lista (opcional, ou final)
  shoppingList.appendChild(li);
  
  // Limpar o input e voltar o foco para ele
  input.value = '';
  input.focus();
});

// Event Delegation para marcar item concluído e remover item
shoppingList.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  
  // Verifica se o clique foi no botão de deletar ou no seu ícone interno
  if (e.target.closest('.delete-btn')) {
    item.remove();
    showToast();
    return;
  }
});

shoppingList.addEventListener('change', (e) => {
  const item = e.target.closest('li');
  if (!item) return;

  // Verifica se o clique foi no checkbox
  if (e.target.type === 'checkbox') {
    if (e.target.checked) {
      item.classList.add('completed');
    } else {
      item.classList.remove('completed');
    }
  }
});
