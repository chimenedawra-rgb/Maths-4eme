const chapters = [
    { id: 1, title: "Relatifs", icon: "➕", color: "linear-gradient(135deg, #6366f1, #a855f7)", questions: [
        { q: "(-5) + (-3) = ?", options: ["-8", "8", "-2", "2"], r: 0, help: "Quand on ajoute deux nombres négatifs, on garde le signe - et on additionne les valeurs." }
    ]},
    { id: 2, title: "Pythagore", icon: "📐", color: "linear-gradient(135deg, #f59e0b, #ef4444)", questions: [
        { q: "Si AB² = 25, alors AB = ?", options: ["5", "10", "2.5", "50"], r: 0, help: "La racine carrée de 25 est 5 car 5 × 5 = 25." }
    ]},
    { id: 3, title: "Fractions", icon: "🍰", color: "linear-gradient(135deg, #10b981, #3b82f6)", questions: [] }
];

const app = {
    user: { name: "", xp: 0 },
    currentQuiz: null,
    currentStep: 0,

    init() {
        this.renderChapters();
    },

    login() {
        const name = document.getElementById('username').value;
        if (!name) return alert("Choisis un nom !");
        this.user.name = name;
        document.getElementById('display-name').innerText = `Salut, ${name} !`;
        this.showScreen('dashboard-screen');
    },

    showScreen(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    },

    renderChapters() {
        const list = document.getElementById('chapter-list');
        chapters.forEach(ch => {
            const card = document.createElement('div');
            card.className = 'chapter-card';
            card.style.background = ch.color;
            card.innerHTML = `<div>${ch.icon}</div><div>${ch.title}</div>`;
            card.onclick = () => this.startQuiz(ch);
            list.appendChild(card);
        });
    },

    startQuiz(chapter) {
        if (chapter.questions.length === 0) return alert("Bientôt disponible !");
        this.currentQuiz = chapter;
        this.currentStep = 0;
        this.showScreen('quiz-screen');
        this.renderQuestion();
    },

    renderQuestion() {
        const q = this.currentQuiz.questions[this.currentStep];
        const container = document.getElementById('question-container');
        const progress = ((this.currentStep + 1) / this.currentQuiz.questions.length) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;

        container.innerHTML = `
            <h2>${q.q}</h2>
            ${q.options.map((opt, i) => `<button class="option-btn" onclick="app.checkAnswer(${i})">${opt}</button>`).join('')}
        `;
    },

    checkAnswer(index) {
        const q = this.currentQuiz.questions[this.currentStep];
        if (index === q.r) {
            alert("Bravo ! ✨\n\n" + q.help);
            this.user.xp += 10;
            document.getElementById('user-xp').innerText = this.user.xp;
        } else {
            alert("Dommage... 💡\n\nNote : " + q.help);
        }
        this.exitQuiz();
    },

    exitQuiz() {
        this.showScreen('dashboard-screen');
    }
};

app.init();