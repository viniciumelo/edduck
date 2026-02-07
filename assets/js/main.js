// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const questions = [
      {
        explanation: `Uma condicional "se" (if) permite que o programa execute um bloco de código apenas quando uma condição for verdadeira. É usada para tomar decisões baseadas em valores.`,
        question: `O que a condicional "se" faz?`,
        choices: [
          { text: 'Executa código repetidamente enquanto a condição for verdadeira', correct: false },
          { text: 'Executa um bloco de código apenas quando a condição for verdadeira', correct: true },
          { text: 'Cria uma função que retorna sempre o mesmo valor', correct: false },
          { text: 'Define variáveis globais automaticamente', correct: false }
        ]
      },
      {
        explanation: `A condicional "se" pode incluir um "senão" (else) para executar código quando a condição for falsa.`,
        question: `Qual é a função do "senão" (else) em uma condicional?`,
        choices: [
          { text: 'Repetir a condição várias vezes', correct: false },
          { text: 'Executar código quando a condição for falsa', correct: true },
          { text: 'Verificar tipos de variáveis', correct: false },
          { text: 'Parar a execução do programa', correct: false }
        ]
      },
      {
        explanation: `É possível combinar várias condições com "e" (&&) ou "ou" (||) para testar mais cenários dentro de um "se".`,
        question: `Como você testa duas condições ao mesmo tempo (ex.: A e B) em muitas linguagens?`,
        choices: [
          { text: 'Usando o operador && (E lógico)', correct: true },
          { text: 'Usando o operador == (igualdade)', correct: false },
          { text: 'Usando apenas parenteses ()', correct: false },
          { text: 'Não é possível testar duas condições ao mesmo tempo', correct: false }
        ]
      }
    ];
  
    let current = 0;
  
    // elementos
    const explEl = document.getElementById('explanation');
    const seguirBtn = document.getElementById('seguir-btn');
    const questionCard = document.getElementById('question-card');
    const questionTitle = document.getElementById('question-title');
    const choicesContainer = document.getElementById('choices');
    const messageEl = document.getElementById('message');
    const duckImg = document.getElementById('duck-img');
    const restartBtn = document.getElementById('restart-btn');
  
    function showExplanation() {
      const q = questions[current];
      explEl.textContent = q.explanation;
      questionCard.classList.add('d-none');
      messageEl.textContent = '';
    }
  
    function openQuestion() {
      const q = questions[current];
      questionTitle.textContent = q.question;
      // limpar escolhas
      choicesContainer.innerHTML = '';
      q.choices.forEach((c, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-primary btn-block mb-2 text-start';
        btn.style.whiteSpace = 'normal';
        btn.textContent = c.text;
        btn.dataset.correct = c.correct ? '1' : '0';
        btn.addEventListener('click', choiceClick);
        choicesContainer.appendChild(btn);
      });
      questionCard.classList.remove('d-none');
      messageEl.textContent = '';
    }
  
    function choiceClick(e) {
      const correct = e.currentTarget.dataset.correct === '1';
      if (correct) {
        // acerto: anima o pato para a direita e some
        messageEl.innerHTML = `<div class="alert alert-success">Resposta correta! O pato avança...</div>`;
        duckImg.classList.remove('shake');
        // forçar reflow se necessário
        void duckImg.offsetWidth;
        duckImg.classList.add('move-right');
        // esperar animação e então avançar
        setTimeout(() => {
          // reset posição (depois de desaparecer) e avançar pergunta
          duckImg.classList.remove('move-right');
          // garante que pato reapareça centralizado para próxima questão
          duckImg.classList.add('centered');
          current++;
          if (current >= questions.length) {
            showVictory();
          } else {
            // exibir explicacao da próxima pergunta
            showExplanation();
          }
        }, 900); // tempo condizente com CSS transition
      } else {
        // erro: mostrar perdeu, permitir tentar novamente
        messageEl.innerHTML = `<div class="alert alert-danger">Você perdeu, tente novamente.</div>`;
        // animação shake
        duckImg.classList.remove('move-right');
        duckImg.classList.add('shake');
        // remove shake depois
        setTimeout(() => duckImg.classList.remove('shake'), 700);
      }
    }
  
    function showVictory() {
      questionCard.classList.add('d-none');
      explEl.textContent = '';
      messageEl.innerHTML = `<div class="alert alert-success"><strong>Parabéns!</strong> Você respondeu todas as questões. O pato concluiu a jornada 🦆🎉</div>`;
      // opcional: pato faz pequena dança (scale)
      duckImg.style.transition = 'transform 0.6s ease';
      duckImg.style.transform = 'translateX(0) scale(1.05)';
      setTimeout(() => {
        duckImg.style.transform = 'translateX(0) scale(1)';
      }, 800);
      restartBtn.classList.remove('d-none');
    }
  
    function restart() {
      current = 0;
      restartBtn.classList.add('d-none');
      // reset visuals
      duckImg.classList.remove('move-right', 'shake');
      duckImg.classList.add('centered');
      duckImg.style.transform = '';
      showExplanation();
    }
  
    // eventos
    seguirBtn.addEventListener('click', openQuestion);
    restartBtn.addEventListener('click', restart);
  
    // iniciar
    showExplanation();
  });
  