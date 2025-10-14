// Aguarda o documento HTML ser completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // --- SELETORES DE ELEMENTOS ---
    // Seleciona os principais elementos da página que vamos manipular
    const resultsGrid = document.querySelector('.results-grid');
    const lookBuilderBar = document.querySelector('.look-builder-bar');
    const lookItemsContainer = document.querySelector('.look-items');
    const priceRangeSlider = document.querySelector('.price-range');
    const priceValueDisplay = document.querySelector('.filter-group h3 .price-value'); // Onde mostra o valor do filtro de preço
    
    // --- DADOS FALSOS (MOCK DATA) ---
    // Em uma aplicação real, estes dados viriam de um servidor/API
    const products = [
        { id: 1, store: 'Loja A', title: 'Casaco de Lã Clássico', price: '299,90', image: 'https://images.unsplash.com/photo-1592878912952-62364023c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 2, store: 'Boutique B', title: 'Trench Coat Bege', price: '450,00', image: 'https://images.unsplash.com/photo-1542842423-8c5f510f5400?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 3, store: 'Moda C', title: 'Jaqueta Puffer Preta', price: '320,50', image: 'https://images.unsplash.com/photo-1519941846830-4c360c7a5a8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 4, store: 'Estilo D', title: 'Blazer de Alfaiataria', price: '380,00', image: 'https://images.unsplash.com/photo-1576525859345-81d33160a4f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 5, store: 'Loja A', title: 'Casaco Sobretudo Cinza', price: '550,00', image: 'https://images.unsplash.com/photo-1600236154211-31412976aa65?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 6, store: 'Boutique B', title: 'Cardigan de Tricô', price: '180,90', image: 'https://images.unsplash.com/photo-1605275525501-f910a8c232ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 7, store: 'Estilo D', title: 'Jaqueta Jeans Vintage', price: '250,00', image: 'https://images.unsplash.com/photo-1543087904-7435f73a3835?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
        { id: 8, store: 'Moda C', title: 'Casaco Corta-vento', price: '199,99', image: 'https://images.unsplash.com/photo-1591047139829-d91620649931?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80' }
    ];

    // --- ESTADO DA APLICAÇÃO ---
    // Guarda os itens que o usuário adicionou ao look atual
    let currentLookItems = [];

    // --- FUNÇÕES ---

    /**
     * Renderiza os produtos na grade.
     */
    function renderProducts() {
        // Limpa a grade antes de adicionar novos itens
        resultsGrid.innerHTML = '';
        
        products.forEach(product => {
            // Cria o HTML para cada card de produto
            const productCardHTML = `
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.title}">
                        <button class="add-to-look-btn" data-product-id="${product.id}" title="Adicionar ao Look">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="product-info">
                        <p class="store-name">${product.store}</p>
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-price">R$ ${product.price}</p>
                    </div>
                </div>
            `;
            // Insere o card gerado na grade
            resultsGrid.insertAdjacentHTML('beforeend', productCardHTML);
        });
    }

    /**
     * Atualiza a barra de montagem de looks com os itens atuais.
     */
    function updateLookBuilder() {
        // Limpa a barra antes de atualizar
        lookItemsContainer.innerHTML = '';

        if (currentLookItems.length > 0) {
            // Se houver itens, remove os placeholders e adiciona as imagens
            currentLookItems.forEach(item => {
                const lookItemHTML = `
                    <div class="look-item" data-product-id="${item.id}">
                        <img src="${item.image}" alt="${item.title}">
                        <button class="remove-look-item-btn" title="Remover Item">×</button>
                    </div>
                `;
                lookItemsContainer.insertAdjacentHTML('beforeend', lookItemHTML);
            });
            // Mostra a barra
            lookBuilderBar.classList.add('active');
        } else {
            // Se não houver itens, mostra os placeholders
            lookItemsContainer.innerHTML = `
                <div class="item-placeholder"><i class="fa-solid fa-shirt"></i></div>
                <div class="item-placeholder"><i class="fa-solid fa-person-dress"></i></div>
                <div class="item-placeholder"><i class="fa-solid fa-shoe-prints"></i></div>
            `;
            // Esconde a barra
            lookBuilderBar.classList.remove('active');
        }
    }

    /**
     * Adiciona um produto ao look.
     * @param {number} productId - O ID do produto a ser adicionado.
     */
    function addToLook(productId) {
        // Verifica se o item já está no look para não adicionar duplicatas
        const isAlreadyInLook = currentLookItems.some(item => item.id === productId);
        
        if (!isAlreadyInLook) {
            // Encontra o produto completo na nossa lista de dados
            const productToAdd = products.find(p => p.id === productId);
            if (productToAdd) {
                // Adiciona o produto ao nosso array de "estado"
                currentLookItems.push(productToAdd);
                // Atualiza a interface gráfica da barra
                updateLookBuilder();
            }
        } else {
            alert('Este item já foi adicionado ao seu look!');
        }
    }

    /**
     * Remove um item do look.
     * @param {number} productId - O ID do produto a ser removido.
     */
    function removeFromLook(productId) {
        // Filtra o array, mantendo apenas os itens que NÃO têm o ID do item a ser removido
        currentLookItems = currentLookItems.filter(item => item.id !== productId);
        // Atualiza a interface gráfica da barra
        updateLookBuilder();
    }


    // --- EVENT LISTENERS (Ouvintes de Eventos) ---

    // 1. Ouve cliques na grade de resultados (usando delegação de eventos)
    resultsGrid.addEventListener('click', (event) => {
        // Procura pelo botão .add-to-look-btn mais próximo do local clicado
        const addButton = event.target.closest('.add-to-look-btn');
        if (addButton) {
            const productId = parseInt(addButton.dataset.productId);
            addToLook(productId);
        }
    });

    // 2. Ouve cliques na barra de montagem de looks (para remover itens)
    lookItemsContainer.addEventListener('click', (event) => {
        const removeButton = event.target.closest('.remove-look-item-btn');
        if (removeButton) {
            const lookItem = event.target.closest('.look-item');
            const productId = parseInt(lookItem.dataset.productId);
            removeFromLook(productId);
        }
    });
    
    // 3. Ouve mudanças no slider de preço
    priceRangeSlider.addEventListener('input', () => {
        // Atualiza o texto para mostrar o preço máximo selecionado
        priceValueDisplay.textContent = `até R$ ${priceRangeSlider.value}`;
    });


    // --- INICIALIZAÇÃO ---
    // Chama as funções iniciais para configurar a página quando ela carrega
    renderProducts();
    updateLookBuilder(); // Para garantir que os placeholders apareçam corretamente
    priceValueDisplay.textContent = `até R$ ${priceRangeSlider.value}`; // Define o valor inicial do slider

});