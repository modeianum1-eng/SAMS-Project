/* quiz.js */

class SAMSQuiz {
  constructor(container) {
    this.container = container;
    // Support both embedded <script type="application/json"> and data-questions attribute
    const jsonScript = container.querySelector('script.quiz-data');
    if (jsonScript) {
      try { this.questions = JSON.parse(jsonScript.textContent); }
      catch(e) { this.questions = []; console.error('Quiz JSON parse error:', e); }
    } else {
      try { this.questions = JSON.parse(container.dataset.questions || '[]'); }
      catch(e) { this.questions = []; }
    }
    this.current = 0;
    this.score = 0;
    this.answered = false;
    this.render();
  }

  render() {
    if (this.questions.length === 0) return;
    this.renderQuestion(this.questions[this.current]);
  }

  renderQuestion(q) {
    const optionKeys = ['A', 'B', 'C', 'D'];
    const label = this.container.querySelector('.quiz-label');
    const question = this.container.querySelector('.quiz-question');
    const optionsEl = this.container.querySelector('.quiz-options');
    const feedback = this.container.querySelector('.quiz-feedback');
    const progress = this.container.querySelector('.quiz-progress');
    const nextBtn = this.container.querySelector('.quiz-next');

    if (label) label.textContent = `Question ${this.current + 1} / ${this.questions.length}`;
    if (question) question.textContent = q.question;
    if (progress) progress.textContent = `${this.current + 1} / ${this.questions.length}`;
    if (feedback) {
      feedback.textContent = '';
      feedback.classList.remove('visible');
    }

    this.answered = false;

    if (optionsEl) {
      optionsEl.innerHTML = q.options.map((opt, i) => `
        <button class="quiz-option" data-index="${i}">
          <span class="quiz-option-key">${optionKeys[i]}</span>
          ${opt}
        </button>
      `).join('');

      optionsEl.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => this.selectOption(btn, q));
      });
    }

    if (nextBtn) {
      nextBtn.style.opacity = '0';
      nextBtn.style.pointerEvents = 'none';
    }
  }

  selectOption(btn, q) {
    if (this.answered) return;
    this.answered = true;

    const selected = parseInt(btn.dataset.index);
    const isCorrect = selected === q.correct;
    const feedback = this.container.querySelector('.quiz-feedback');
    const nextBtn = this.container.querySelector('.quiz-next');

    this.container.querySelectorAll('.quiz-option').forEach((b, i) => {
      b.style.pointerEvents = 'none';
      if (i === q.correct) b.classList.add('correct');
      else if (i === selected && !isCorrect) b.classList.add('wrong');
    });

    if (feedback) {
      feedback.textContent = q.explanation || (isCorrect ? 'Correct.' : `La bonne réponse est : ${q.options[q.correct]}`);
      feedback.classList.add('visible');
    }

    if (isCorrect) this.score++;

    if (nextBtn) {
      nextBtn.style.transition = 'opacity 0.3s';
      nextBtn.style.opacity = '1';
      nextBtn.style.pointerEvents = 'auto';
    }
  }

  next() {
    if (!this.answered) return;
    this.current++;

    if (this.current >= this.questions.length) {
      this.showResult();
      return;
    }

    this.renderQuestion(this.questions[this.current]);
  }

  showResult() {
    const pct = Math.round((this.score / this.questions.length) * 100);
    const passed = pct >= 70;

    this.container.innerHTML = `
      <div class="quiz-label">Résultat</div>
      <div class="quiz-question" style="font-size:48px;font-family:var(--font-mono);letter-spacing:-0.04em;margin-bottom:12px;">${pct}<span style="font-size:20px;color:var(--cyan-pulse)">%</span></div>
      <p style="font-size:13px;color:var(--white-muted);margin-bottom:24px;">${this.score} / ${this.questions.length} réponses correctes — ${passed ? 'Formation validée' : 'Révision recommandée'}</p>
      <button class="btn-ghost" onclick="location.reload()" style="font-size:12px;padding:10px 24px;cursor:none;">Recommencer</button>
    `;
  }
}

// Init all quiz containers
document.querySelectorAll('[data-quiz]').forEach(el => {
  const nextBtn = el.querySelector('.quiz-next');
  const quiz = new SAMSQuiz(el);
  if (nextBtn) nextBtn.addEventListener('click', () => quiz.next());
});
