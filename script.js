function confirmarEscolhas() {

    const cafe = document.querySelector(
        'input[name="cafe"]:checked'
    );

    const almoco = document.querySelector(
        'input[name="almoco"]:checked'
    );

    const lanche = document.querySelector(
        'input[name="lanche da tarde"]:checked'
    );

    const mensagem = document.getElementById("mensagem");

    // Verifica se todas as refeições foram respondidas
    if (!lanche da manhã || !almoco || !lanche da tarde) {
        mensagem.textContent =
            "⚠️ Por favor, responda todas as refeições antes de confirmar.";

        mensagem.style.color = "#d97706";
        return;
    }

    // Monta o agradecimento
    mensagem.innerHTML = `
        <div class="agradecimento">
            <h2>💚 Obrigado pela sua participação!</h2>

            <p>
                Suas escolhas foram registradas com sucesso!
            </p>

            <p>
                Ao informar quais refeições pretende consumir,
                você ajuda a escola a organizar melhor a alimentação
                e evitar o desperdício de alimentos.
            </p>

            <h3>Juntos podemos fazer a diferença! 🍎</h3>
        </div>
    `;

    mensagem.style.color = "#258653";

    // Limpa as opções selecionadas
    document.querySelectorAll(
        'input[type="radio"]'
    ).forEach(input => {
        input.checked = false;
    });
    function testarBotao() {
    alert("O JAVASCRIPT ESTÁ FUNCIONANDO!");

    document.getElementById("mensagem").innerHTML =
        "💚 Obrigado por participar! Você está ajudando a evitar o desperdício de alimentos!";
}

