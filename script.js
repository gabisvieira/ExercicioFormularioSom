function desabilitarOptions(nomeQuestao){
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option => {
        if (!option.checked){
            option.disabled = true;
        }
    });
}


function playSound(){
    let clickSound = document.getElementById('selecionaSom');
    clickSound.play();
}

function submitQuiz(){
   
    let respostasCorretas = {
        q1: 'C',
        q2: 'D',
        q3: 'A',
        q4: 'B',
        q5: 'E',
        q6: 'A',
        q7: 'C',
        q8: 'B',
        q9: 'C',
        q10:'E'
    };

    const form = document.getElementById('quiz-form');
    let score = 0;

    for (let key in respostasCorretas){
        let respostaUsuario = form.elements[key].value;
        if(respostaUsuario === respostasCorretas[key]){
            score++;
        }
    }

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas`;

    if (score === 0) {
        resultado.innerHTML = `Você não acertou nenhuma pergunta 😢`;
        const perdeuSom = document.getElementById('perdeuSom');
        perdeuSom.play();
    } 
    else if (score === 10){
        resultado.innerHTML = `Parabéns! Você acertou todas as 10 perguntas 🎉`;
        const venceuSom = document.getElementById('venceuSom');
        venceuSom.play();
    } 
    else {
        resultado.innerHTML = `Você acertou ${score} de 10 perguntas, tente mais uma vez!`;
        const metadeSom = document.getElementById('metadeSom');
        metadeSom.play();
    }

    document.getElementById('resetButtonId').disabled = false;
    document.getElementById('submitQuizId').disabled = true;
}

function resetQuiz(){
    const form = document.getElementById('quiz-form');
    form.reset();

    let options = document.querySelectorAll('input[type="radio"]');
    options.forEach(option => option.disabled = false);

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    document.getElementById('submitQuizId').disabled = false;
    document.getElementById('resetButtonId').disabled = true;
}
