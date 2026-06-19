(function() {
  "use strict";

  // ----- DADOS DO QUIZ (perguntas, respostas, dicas) -----
  const questions = [
    {
      id: 1,
      text: "De acordo com Kotler e Armstrong (2007), qual é a definição fundamental de marketing?",
      options: [
        "A. Um processo administrativo e social pelo qual indivíduos e organizações obtêm o que necessitam e desejam por meio da criação e troca de valor.",
        "B. Um conjunto de técnicas destinadas exclusivamente a aumentar as vendas e a propaganda de produtos.",
        "C. Uma ferramenta de manipulação de mercado para criar necessidades artificiais em consumidores passivos.",
        "D. A simples atividade de dirigir o fluxo de produtos do produtor ao consumidor sem envolver relacionamentos."
      ],
      correct: 0,
      dica: "Considere o marketing como um processo de troca que visa a satisfação mútua e relacionamentos de longo prazo."
    },
    {
      id: 2,
      text: "Dentro da 'Tríade do Consumo', como se definem as 'Necessidades'?",
      options: [
        "A. Desejos por produtos específicos apoiados pela capacidade de compra do indivíduo.",
        "B. Objetos específicos que satisfazem uma carência, moldados pela cultura e pela personalidade.",
        "C. Preferências individuais por marcas consagradas no mercado consumidor.",
        "D. Estados de privação percebida, incluindo requisitos humanos básicos como alimentação, segurança e afeto."
      ],
      correct: 3,
      dica: "Pense no que é essencial para a sobrevivência e o bem-estar básico do ser humano."
    },
    {
      id: 3,
      text: "Qual é a principal diferença entre 'Desejo' e 'Demanda' no contexto de marketing?",
      options: [
        "A. Não há diferença técnica, sendo termos sinônimos na literatura de Kotler.",
        "B. O desejo é inato, enquanto a demanda é criada pela propaganda televisiva.",
        "C. A demanda ocorre quando um desejo por um produto específico é respaldado pela capacidade de pagamento.",
        "D. A demanda é a necessidade básica, enquanto o desejo é a escolha do produto."
      ],
      correct: 2,
      dica: "Reflita sobre o papel que o poder aquisitivo exerce na transição entre querer algo e poder adquiri-lo."
    },
    {
      id: 4,
      text: "Como é estruturada a 'Equação de Valor' para o cliente?",
      options: [
        "A. Valor é igual à soma de todos os benefícios emocionais dividida pelo preço pago.",
        "B. Valor é a diferença entre os benefícios percebidos (emocionais, práticos) e os custos (monetários, tempo, esforço).",
        "C. Valor é o custo total de produção somado à margem de lucro desejada pelo fabricante.",
        "D. Valor é o lucro bruto obtido pela empresa na venda de um serviço tecnológico."
      ],
      correct: 1,
      dica: "Pense no balanço mental que o consumidor faz entre o que ele ganha e o que ele sacrifica."
    },
    {
      id: 5,
      text: "A 'Orientação para o Produto' baseia-se em qual premissa?",
      options: [
        "A. O foco deve estar em vendas agressivas e promoções para desovar estoques.",
        "B. O lucro deve vir prioritariamente da redução drástica de custos de distribuição.",
        "C. A empresa deve primeiro identificar as necessidades do mercado antes de fabricar qualquer item.",
        "D. Os consumidores preferem produtos que ofereçam mais qualidade, desempenho e características inovadoras."
      ],
      correct: 3,
      dica: "Lembre-se da filosofia de que um produto excelente 'se vende sozinho'."
    },
    {
      id: 6,
      text: "Qual é a principal característica da 'Orientação para o Marketing' (ou Relacionamento)?",
      options: [
        "A. Adoção de uma perspectiva de 'dentro para fora', focando na capacidade fabril.",
        "B. A crença de que o preço baixo é o único fator de decisão do consumidor.",
        "C. O uso de técnicas de persuasão para convencer o cliente a comprar o excesso de produção.",
        "D. O lucro é obtido por meio da satisfação do cliente e da criação de relacionamentos duradouros."
      ],
      correct: 3,
      dica: "Considere quem é o centro de todas as decisões estratégicas nesta filosofia."
    },
    {
      id: 7,
      text: "No microambiente de marketing, quem são os 'Intermediários'?",
      options: [
        "A. Empresas que ajudam a organização a promover, vender e distribuir seus produtos ao consumidor final.",
        "B. Os concorrentes diretos que disputam os mesmos fornecedores de matéria-prima.",
        "C. As agências governamentais que regulam as leis de proteção de dados.",
        "D. Os departamentos internos da empresa, como financeiro e contabilidade."
      ],
      correct: 0,
      dica: "Pense nas entidades que facilitam o fluxo do produto até chegar ao comprador."
    },
    {
      id: 8,
      text: "O 'Ambiente Demográfico', parte do macroambiente, estuda quais fatores?",
      options: [
        "A. As leis e grupos de pressão que limitam as atividades das organizações.",
        "B. A escassez de matérias-primas e o aumento da poluição global.",
        "C. As características da população humana, como tamanho, densidade, idade, sexo e ocupação.",
        "D. As tendências de inovações tecnológicas e a presença de automação."
      ],
      correct: 2,
      dica: "Foque nas estatísticas e composições que descrevem os agrupamentos humanos."
    },
    {
      id: 9,
      text: "Qual força do macroambiente envolve as leis (como a LGPD) e órgãos governamentais?",
      options: [
        "A. Ambiente Cultural.",
        "B. Ambiente Político-Legal.",
        "C. Ambiente Econômico.",
        "D. Ambiente Tecnológico."
      ],
      correct: 1,
      dica: "Reflita sobre o sistema que estabelece as regras e normas de conduta para a sociedade."
    },
    {
      id: 10,
      text: "O que caracteriza o 'Ambiente Natural' nas análises de macroambiente?",
      options: [
        "A. Os recursos naturais que servem de insumo para o marketing ou que são afetados por ele.",
        "B. A distribuição geográfica da população em áreas urbanas e rurais.",
        "C. A taxa de juros e o crescimento do Produto Interno Bruto (PIB).",
        "D. A evolução das redes sociais e do comportamento digital dos jovens."
      ],
      correct: 0,
      dica: "Considere os insumos físicos provenientes do planeta que a indústria utiliza."
    }
  ];

  // ----- estado -----
  let currentIndex = 0;
  let userAnswers = new Array(questions.length).fill(null);
  let answerStatus = new Array(questions.length).fill(null);

  const container = document.getElementById('quizContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const restartBtn = document.getElementById('restartBtn');
  const counterSpan = document.getElementById('questionCounter');
  const progressFill = document.getElementById('progressFill');

  // ----- funções auxiliares -----
  function renderQuestion(index) {
    const q = questions[index];
    const selected = userAnswers[index];
    const status = answerStatus[index];

    let html = `<div class="question-card">`;
    html += `<div class="question-number">Questão ${index+1} de ${questions.length}</div>`;
    html += `<div class="question-text">${q.text}</div>`;
    html += `<div class="dica-box">${q.dica}</div>`;
    html += `<div class="options">`;

    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, idx) => {
      let classes = 'option';
      let letter = letters[idx];
      if (selected !== null && idx === selected) {
        classes += ' selected';
      }
      if (status !== null) {
        classes += ' disabled';
        if (idx === q.correct) {
          classes += ' correct';
        } else if (selected !== null && idx === selected && idx !== q.correct) {
          classes += ' incorrect';
        }
      }
      html += `<div class="${classes}" data-optindex="${idx}">
        <span class="letter">${letter}</span> ${opt}
      </div>`;
    });

    html += `</div>`;

    let feedbackMsg = '';
    let feedbackClass = '';
    if (status === 'correct') {
      feedbackMsg = '✅ Resposta correta!';
      feedbackClass = 'correct-fb';
    } else if (status === 'incorrect') {
      feedbackMsg = '❌ Resposta incorreta. A opção correta é ' + letters[q.correct] + '.';
      feedbackClass = 'incorrect-fb';
    }
    html += `<div class="feedback-area ${status ? 'show' : ''} ${feedbackClass}">${feedbackMsg}</div>`;
    html += `</div>`;
    container.innerHTML = html;

    counterSpan.textContent = `${index+1} / ${questions.length}`;
    const pct = ((index + 1) / questions.length) * 100;
    progressFill.style.width = pct + '%';

    if (status === null) {
      const optElements = container.querySelectorAll('.option');
      optElements.forEach(el => {
        el.addEventListener('click', function(e) {
          const optIdx = parseInt(this.dataset.optindex);
          if (answerStatus[currentIndex] !== null) return;
          userAnswers[currentIndex] = optIdx;
          const isCorrect = (optIdx === q.correct);
          answerStatus[currentIndex] = isCorrect ? 'correct' : 'incorrect';
          renderQuestion(currentIndex);
          updateButtons();
        });
      });
    }

    updateButtons();
  }

  function updateButtons() {
    prevBtn.disabled = (currentIndex === 0);
    const isLast = (currentIndex === questions.length - 1);
    const isAnswered = answerStatus[currentIndex] !== null;

    if (isLast) {
      if (isAnswered) {
        nextBtn.textContent = '📊 Ver resultado';
        nextBtn.disabled = false;
      } else {
        nextBtn.textContent = 'Responda para finalizar';
        nextBtn.disabled = true;
      }
    } else {
      nextBtn.textContent = 'Próxima ▶';
      nextBtn.disabled = !isAnswered;
    }

    const allAnswered = answerStatus.every(s => s !== null);
    restartBtn.style.display = allAnswered ? 'inline-flex' : 'none';
    if (allAnswered && isLast && isAnswered) {
      nextBtn.textContent = '📊 Ver resultado';
      nextBtn.disabled = false;
    }
  }

  function showResults() {
    const total = questions.length;
    const corrects = answerStatus.filter(s => s === 'correct').length;
    let msg = '';
    if (corrects === total) msg = '🎉 Perfeito! Você acertou todas!';
    else if (corrects >= 8) msg = '👏 Muito bom! Você domina o assunto.';
    else if (corrects >= 6) msg = '📖 Bom desempenho. Revisar alguns tópicos pode ajudar.';
    else msg = '📚 Vale revisar os conceitos. Tente novamente!';

    let html = `<div class="question-card results-box">
      <h2>🏁 Quiz finalizado</h2>
      <div class="score">${corrects} / ${total}</div>
      <div class="message">${msg}</div>
      <div style="margin-top:1.5rem; display:flex; gap:0.8rem; justify-content:center; flex-wrap:wrap;">
        <button class="btn btn-restart" id="restartFromResults">↻ Refazer quiz</button>
      </div>
    </div>`;
    container.innerHTML = html;
    document.getElementById('restartFromResults')?.addEventListener('click', restartQuiz);
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'none';
    counterSpan.textContent = `✅ ${corrects}/${total}`;
    progressFill.style.width = '100%';
  }

  function restartQuiz() {
    currentIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    answerStatus = new Array(questions.length).fill(null);
    prevBtn.style.display = 'inline-flex';
    nextBtn.style.display = 'inline-flex';
    restartBtn.style.display = 'none';
    renderQuestion(0);
    updateButtons();
  }

  function goToPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion(currentIndex);
    }
  }

  function goToNext() {
    if (currentIndex === questions.length - 1) {
      const allAnswered = answerStatus.every(s => s !== null);
      if (allAnswered) {
        showResults();
      } else {
        alert('Responda todas as perguntas antes de ver o resultado.');
      }
      return;
    }
    if (answerStatus[currentIndex] !== null && currentIndex < questions.length - 1) {
      currentIndex++;
      renderQuestion(currentIndex);
    }
  }

  // ----- inicialização -----
  function init() {
    renderQuestion(0);
    prevBtn.addEventListener('click', goToPrev);
    nextBtn.addEventListener('click', goToNext);
    restartBtn.addEventListener('click', restartQuiz);
  }

  init();
})();