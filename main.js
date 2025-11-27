document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('nota-form');
    const mediaDisplay = document.getElementById('media-display');
    const statusDisplay = document.getElementById('status-display');
    const mediaMinima = 6.0; // A média mínima para aprovação é 6

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o recarregamento da página

        // 1. Obter os valores das notas
        const nota1 = parseFloat(document.getElementById('nota1').value);
        const nota2 = parseFloat(document.getElementById('nota2').value);

        // 2. Calcular a Média: (Nota 1 + Nota 2) / 2
        const media = (nota1 + nota2) / 2;

        // Formatar a média para uma casa decimal
        const mediaFormatada = media.toFixed(1);

        // 3. Exibir a Média
        mediaDisplay.textContent = `Média Calculada: ${mediaFormatada}`;
        
        // 4. Verificar o Status de Aprovação
        if (media >= mediaMinima) {
            statusDisplay.textContent = 'Status: APROVADO! 🎉';
            statusDisplay.className = 'aprovado';
        } else {
            statusDisplay.textContent = 'Status: REPROVADO. 😥';
            statusDisplay.className = 'reprovado';
        }
    });
});