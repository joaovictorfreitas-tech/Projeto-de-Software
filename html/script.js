// NOSSO "BANCO DE DADOS" DE PRODUTOS ATUALIZADO COM ROUPAS CASUAIS
const allProducts = [
    { id: 1, title: 'Moletom Canguru Básico', store: 'Conforto Urbano', price: 159.90, size: ['P', 'M', 'G', 'GG'], color: 'Cinza', category: 'Casacos', image: 'https://images.pexels.com/photos/1018598/pexels-photo-1018598.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 2, title: 'Short Jeans Desfiado', store: 'Estilo Livre', price: 99.00, size: ['36', '38', '40', '42'], color: 'Jeans Azul', category: 'Shorts', image: 'https://images.pexels.com/photos/1683439/pexels-photo-1683439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 3, title: 'Camiseta de Algodão Oversized', store: 'Minimalist Trend', price: 79.50, size: ['P', 'M', 'G'], color: 'Branco', category: 'Camisetas', image: 'https://images.pexels.com/photos/2292953/pexels-photo-2292953.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 4, title: 'Calça Jogger Cargo', store: 'Aventura Urbana', price: 189.90, size: ['P', 'M', 'G'], color: 'Verde Militar', category: 'Calças', image: 'https://images.pexels.com/photos/6782356/pexels-photo-6782356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 5, title: 'Jaqueta Corta Vento Esportiva', store: 'Atleta Casual', price: 249.99, size: ['M', 'G', 'GG'], color: 'Preto', category: 'Casacos', image: 'https://images.pexels.com/photos/794062/pexels-photo-794062.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 6, title: 'Saia Jeans Clássica', store: 'Jeans Mania', price: 119.90, size: ['34', '36', '38', '40'], color: 'Jeans Azul Escuro', category: 'Saias', image: 'https://images.pexels.com/photos/2791659/pexels-photo-2791659.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 7, title: 'Vestido T-shirt Básico', store: 'Comfy & Chic', price: 85.00, size: ['P', 'M', 'G'], color: 'Preto', category: 'Vestidos', image: 'https://images.pexels.com/photos/1036859/pexels-photo-1036859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 8, title: 'Top Cropped Canelado', store: 'Tendência Agora', price: 59.90, size: ['PP', 'P', 'M'], color: 'Branco', category: 'Blusas', image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' }
];

document.addEventListener('DOMContentLoaded', () => {

    const resultsGrid = document.querySelector('.results-grid');
    
    // --- FUNÇÃO PARA MOSTRAR OS PRODUTOS NA TELA ---
    function renderProducts(productsToRender) {
        resultsGrid.innerHTML = '';
        productsToRender.forEach(product => {
            const productCardHTML = `
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.title}">
                        <button class="add-to-look-btn" data-product-id="${product.id}"><i class="fa-solid fa-shirt"></i></button>
                    </div>
                    <div class="product-info">
                        <p class="store-name">${product.store}</p>
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                </div>
            `;
            resultsGrid.innerHTML += productCardHTML;
        });
    }

    // --- FUNCIONALIDADE DE SELEÇÃO DE FILTROS ---
    function setupFilterSelection(selector) {
        const options = document.querySelectorAll(selector);
        options.forEach(option => {
            option.addEventListener('click', (event) => {
                event.preventDefault();
                options.forEach(sibling => sibling.classList.remove('active'));
                option.classList.add('active');
            });
        });
    }
    setupFilterSelection('.filter-group ul li a');
    setupFilterSelection('.size-options span');

    // --- FUNCIONALIDADE DA FAIXA DE PREÇO ---
    const priceRange = document.querySelector('.price-range');
    const priceValueDisplay = document.querySelector('.price-value');
    function updatePriceDisplay() {
        priceValueDisplay.textContent = `até R$ ${priceRange.value}`;
    }
    updatePriceDisplay();
    priceRange.addEventListener('input', updatePriceDisplay);

    // --- FUNCIONALIDADE DO BOTÃO APLICAR FILTROS ---
    const applyFiltersBtn = document.querySelector('.apply-filters');
    applyFiltersBtn.addEventListener('click', () => {
        const activeCategory = document.querySelector('.filter-group ul li a.active').textContent;
        const activeSize = document.querySelector('.size-options span.active').textContent;
        const maxPrice = parseFloat(document.querySelector('.price-range').value);

        const filteredProducts = allProducts.filter(product => {
            const categoryMatch = product.category === activeCategory;
            const sizeMatch = product.size.includes(activeSize);
            const priceMatch = product.price <= maxPrice;
            return categoryMatch && sizeMatch && priceMatch;
        });
        renderProducts(filteredProducts);
    });

    // --- FUNCIONALIDADE DO MONTADOR DE LOOKS ---
    let currentLook = [];
    const lookBuilderBar = document.querySelector('.look-builder-bar');
    const lookItemsContainer = document.querySelector('.look-items');

    // ADICIONAR item ao look
    resultsGrid.addEventListener('click', (event) => {
        const clickedButton = event.target.closest('.add-to-look-btn');
        if (!clickedButton) return;

        const productId = parseInt(clickedButton.dataset.productId);
        const productToAdd = allProducts.find(p => p.id === productId);

        if (productToAdd && !currentLook.find(p => p.id === productId)) {
            currentLook.push(productToAdd);
            updateLookBuilderBar();
        } else if (productToAdd) {
            alert('Este item já está no seu look!');
        }
    });
    
    // [NOVO] REMOVER item do look
    lookItemsContainer.addEventListener('click', (event) => {
        const removeButton = event.target.closest('.remove-look-item-btn');
        if (!removeButton) return; // Se não clicou no 'X', não faz nada

        const productIdToRemove = parseInt(removeButton.dataset.productId);
        
        // Filtra o array, mantendo apenas os itens que NÃO têm o ID a ser removido
        currentLook = currentLook.filter(product => product.id !== productIdToRemove);

        updateLookBuilderBar(); // Atualiza a barra com a nova lista de itens
    });

    function updateLookBuilderBar() {
        lookItemsContainer.innerHTML = '';
        if (currentLook.length > 0) {
            lookBuilderBar.classList.add('active');
            currentLook.forEach(product => {
                const lookItemHTML = `
                    <div class="look-item">
                        <img src="${product.image}" alt="${product.title}">
                        <button class="remove-look-item-btn" data-product-id="${product.id}">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                `;
                lookItemsContainer.innerHTML += lookItemHTML;
            });
        } else {
            lookBuilderBar.classList.remove('active');
        }
    }
    
    // --- FUNCIONALIDADE DO BOTÃO "SALVAR LOOK" ---
    const saveLookBtn = document.querySelector('.save-look-btn');
    const lookNameInput = document.querySelector('.look-actions input');
    
    saveLookBtn.addEventListener('click', () => {
        const lookName = lookNameInput.value.trim();

        if (currentLook.length === 0) {
            alert('Adicione pelo menos um item para salvar o look!');
            return;
        }
        if (lookName === '') {
            alert('Por favor, dê um nome para o seu look!');
            return;
        }
    
        const lookToSave = {
            name: lookName,
            productIds: currentLook.map(product => product.id)
        };
    
        console.log('Look salvo (simulação):', lookToSave);
        alert(`Look "${lookName}" salvo com sucesso!`);
    
        currentLook = [];
        lookNameInput.value = '';
        updateLookBuilderBar();
    });

    // --- CARREGAMENTO INICIAL DOS PRODUTOS ---
    renderProducts(allProducts);
});