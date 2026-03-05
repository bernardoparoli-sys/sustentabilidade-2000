// === INTERATIVIDADE: MENSAGEM NOS CARDS ===

// 1. Primeiro, precisamos esperar todo o conteúdo HTML carregar
document.addEventListener('DOMContentLoaded', function() {

    // 2. Pegamos todos os elementos que tem a classe 'card-acao' e guardamos em uma lista
    const cards = document.querySelectorAll('.card-acao');

    // 3. Pegamos o elemento (a caixa) onde a mensagem vai aparecer, pelo seu ID
    const caixaMensagem = document.getElementById('mensagem-interativa');

    // 4. Verificamos se os cards e a caixa existem na página (para evitar erros)
    if (cards.length > 0 && caixaMensagem) {

        // 5. Para CADA card que encontramos, vamos adicionar um "ouvinte de evento"
        cards.forEach(card => {
            // O evento é 'click' (clique). Quando o usuário clicar, a função dentro das {} será executada.
            card.addEventListener('click', function() {

                // 6. 'this' se refere ao card que foi clicado.
                // Vamos pegar o texto que estava guardado no atributo 'data-mensagem' que criamos no HTML.
                const mensagem = this.getAttribute('data-mensagem');

                // 7. Agora, vamos colocar essa mensagem dentro da nossa caixa de mensagem.
                caixaMensagem.textContent = mensagem;

                // 8. (EXTRA) Dá um efeito visual legal: muda a cor de fundo da caixa rapidamente
                caixaMensagem.style.backgroundColor = '#FFF59D'; // Amarelo mais forte

                // Depois de 0.3 segundos (300ms), volta ao normal
                setTimeout(function() {
                    caixaMensagem.style.backgroundColor = '#FFF9C4'; // Volta ao amarelo original
                }, 300);

            });
        });

    } else {
        console.log("Elementos para a interação não foram encontrados.");
    }

    // (Opcional) Poderíamos adicionar mais interações aqui no futuro, 
    // como um efeito de rolagem suave para o menu, etc.
});