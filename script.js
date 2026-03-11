// O script será executado assim que a página for totalmente carregada
document.addEventListener('DOMContentLoaded', () => {

    // 1. Janela Boas Vindas + Prompt: Digite o nome do visitante [cite: 29, 30]
    const nomeVisitante = prompt("Olá! Seja bem-vindo(a)! Digite o seu nome, por favor:");

    // Verifica se o nome foi fornecido e exibe uma mensagem de boas-vindas
    if (nomeVisitante) {
        alert(`Boas-vindas, ${nomeVisitante}!`);
    } else {
        alert("Bem-vindo(a)!");
    }

    // 2. Alert: Objetivo da Página [cite: 31]
    alert("Objetivo da Página: Apresentar um breve resumo profissional, Soft Skills e Hard Skills para a atividade OAT 2.");

});