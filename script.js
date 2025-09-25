// Hàm trợ giúp: Lấy số nguyên ngẫu nhiên trong khoảng [min, max]
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Hàm trợ giúp: Xáo trộn một mảng
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Các hàm tạo ra từng loại câu hỏi

// Loại 1: Tính det(kA)
function generateDetKAGquestion() {
    const k = getRandomInt(2, 5);
    const n = getRandomInt(2, 4);
    const detA = getRandomInt(1, 10);
    const answer = Math.pow(k, n) * detA;
    
    // Tạo đáp án nhiễu
    const wrongAnswer1 = k * detA; // Lỗi sai phổ biến
    const wrongAnswer2 = Math.pow(k, n) + detA;
    const wrongAnswer3 = n * k * detA;
    
    let choices = [answer, wrongAnswer1, wrongAnswer2, wrongAnswer3];
    // Loại bỏ các đáp án trùng lặp (nếu có) và xáo trộn
    choices = shuffleArray([...new Set(choices.map(String))]);

    return {
        question: `Một ma trận vuông A cấp ${n} có det(A) = ${detA}. Tính det(${k}A).`,
        questionLatex: `\\text{Cho A là ma trận vuông cấp ${n}, } \\det(A) = ${detA}. \\text{ Tính } \\det(${k}A).`,
        choices: choices,
        answer: String(answer),
        hint: `Sử dụng công thức det(kA) = k^n * det(A).`,
        solution: `Áp dụng tính chất det(kA) = k^n * det(A), với k=${k}, n=${n} và det(A)=${detA}. Ta có: det(${k}A) = ${k}^${n} * det(A) = ${Math.pow(k,n)} * ${detA} = ${answer}.`
    };
}

// Loại 2: Tính det(AB), det(A⁻¹), det(A^k)
function generateDetProductInverseQuestion() {
    const detA = getRandomInt(2, 20);
    const detB = getRandomInt(2, 10);
    
    const type = getRandomInt(1, 3);
    let question, questionLatex, answer, solution, choices;

    switch (type) {
        case 1: // det(AB)
            answer = detA * detB;
            question = `Cho hai ma trận vuông A, B có det(A) = ${detA} và det(B) = ${detB}. Tính det(AB).`;
            questionLatex = `\\det(A) = ${detA}, \\det(B) = ${detB}. \\text{ Tính } \\det(AB).`;
            solution = `Áp dụng tính chất det(AB) = det(A) * det(B) = ${detA} * ${detB} = ${answer}.`;
            choices = shuffleArray([String(answer), String(detA + detB), String(detA - detB), String(Math.round(detA / detB))]);
            break;
        case 2: // det(A⁻¹)
            answer = (1 / detA).toFixed(2); // Làm tròn cho đẹp
            question = `Cho ma trận khả nghịch A có det(A) = ${detA}. Tính det(A⁻¹).`;
            questionLatex = `\\det(A) = ${detA}. \\text{ Tính } \\det(A^{-1}).`;
            solution = `Áp dụng tính chất det(A⁻¹) = 1 / det(A) = 1 / ${detA} ≈ ${answer}.`;
            choices = shuffleArray([String(answer), String(detA), String(-detA), "0"]);
            break;
        case 3: // det(A^k)
            const k = getRandomInt(2, 3);
            answer = Math.pow(detA, k);
            question = `Cho ma trận A có det(A) = ${detA}. Tính det(A^${k}).`;
            questionLatex = `\\det(A) = ${detA}. \\text{ Tính } \\det(A^${k}).`;
            solution = `Áp dụng tính chất det(A^k) = (det(A))^k = (${detA})^${k} = ${answer}.`;
            choices = shuffleArray([String(answer), String(k * detA), String(detA + k), String(Math.pow(k, detA))]);
            break;
    }
     return { question, questionLatex, choices, answer, hint: "Sử dụng các tính chất về tích, nghịch đảo, hoặc lũy thừa của định thức.", solution };
}

// Loại 3: Định thức bằng 0
function generateZeroDetQuestion() {
    const type = getRandomInt(1, 2);
    let question, questionLatex, solution;
    const a = getRandomInt(1,5), b = getRandomInt(1,5), c = getRandomInt(1,5);
    const k = getRandomInt(2,4);

    if (type === 1) { // Dòng/cột 0
        question = "Tính định thức của ma trận sau:";
        questionLatex = `A = \\begin{pmatrix} ${a} & ${b} & ${c} \\\\ 0 & 0 & 0 \\\\ ${getRandomInt(1,9)} & ${getRandomInt(1,9)} & ${getRandomInt(1,9)} \\end{pmatrix}`;
        solution = "Đáp án là 0. Ma trận có một dòng chứa toàn số 0 nên định thức của nó bằng 0.";
    } else { // Dòng/cột tỉ lệ
        question = "Tính định thức của ma trận sau:";
        questionLatex = `A = \\begin{pmatrix} ${a} & ${b} & ${c} \\\\ ${getRandomInt(1,9)} & ${getRandomInt(1,9)} & ${getRandomInt(1,9)} \\\\ ${k*a} & ${k*b} & ${k*c} \\end{pmatrix}`;
        solution = `Đáp án là 0. Dòng 3 bằng ${k} lần dòng 1 (d₃ = ${k}d₁). Khi các dòng của ma trận phụ thuộc tuyến tính, định thức bằng 0.`;
    }
    
    return {
        question,
        questionLatex,
        choices: shuffleArray(["0", "1", "-1", String(a*b*c)]),
        answer: "0",
        hint: "Kiểm tra xem ma trận có dòng/cột đặc biệt nào không (VD: toàn số 0, tỉ lệ với nhau).",
        solution
    };
}

// Hàm tổng hợp: Chọn ngẫu nhiên một loại câu hỏi để tạo
function generateQuestion() {
    const questionType = getRandomInt(1, 3);
    switch (questionType) {
        case 1:
            return generateDetKAGquestion();
        case 2:
            return generateDetProductInverseQuestion();
        case 3:
            return generateZeroDetQuestion();
        default:
            return generateDetKAGquestion();
    }
}

// Tạo ra danh sách 100 câu hỏi
const quizData = [];
for (let i = 0; i < 100; i++) {
    quizData.push(generateQuestion());
}

// --- PHẦN CODE LOGIC (Giữ nguyên phần lớn, chỉ cập nhật bộ đếm) ---
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const questionLatex = document.getElementById('question-latex');
const choicesContainer = document.getElementById('choices-container');
const hintBtn = document.getElementById('hint-btn');
const submitBtn = document.getElementById('submit-btn');
const aiBtn = document.getElementById('ai-btn');
const hintText = document.getElementById('hint-text');
const feedbackText = document.getElementById('feedback-text');
const solutionSection = document.getElementById('solution-section');
const solutionText = document.getElementById('solution-text');
const nextBtn = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let selectedAnswer = null;

function updateCounter() {
    questionCounter.textContent = `${currentQuestionIndex + 1}/${quizData.length}`;
}

function loadQuestion() {
    updateCounter();
    selectedAnswer = null;
    hintText.textContent = '';
    feedbackText.textContent = '';
    solutionSection.classList.add('hidden');
    submitBtn.disabled = false;
    choicesContainer.innerHTML = '';

    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    questionLatex.textContent = `$$${currentQuestion.questionLatex}$$`;
    renderMathInElement(questionLatex);

    currentQuestion.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerHTML = choice; // Dùng innerHTML để render LaTeX nếu cần
        button.classList.add('choice-btn');
        button.addEventListener('click', () => selectChoice(button, choice));
        choicesContainer.appendChild(button);
    });
}

function selectChoice(button, choice) {
    Array.from(choicesContainer.children).forEach(btn => {
        btn.classList.remove('selected');
    });
    button.classList.add('selected');
    selectedAnswer = choice;
}

hintBtn.addEventListener('click', () => {
    hintText.textContent = `Gợi ý: ${quizData[currentQuestionIndex].hint}`;
});

submitBtn.addEventListener('click', () => {
    if (selectedAnswer === null) {
        alert("Vui lòng chọn một đáp án!");
        return;
    }

    const currentQuestion = quizData[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.answer;

    if (isCorrect) {
        feedbackText.textContent = "Chính xác! Tuyệt vời!";
        feedbackText.className = 'correct';
    } else {
        feedbackText.textContent = "Chưa đúng rồi. Cùng xem lại nhé!";
        feedbackText.className = 'incorrect';
    }

    Array.from(choicesContainer.children).forEach(button => {
        if (button.textContent === currentQuestion.answer) {
            button.classList.add('correct');
        } else if (button.textContent === selectedAnswer) {
            button.classList.add('incorrect');
        }
        button.disabled = true;
    });

    solutionText.innerHTML = currentQuestion.solution;
    renderMathInElement(solutionText); // Render LaTeX trong lời giải
    solutionSection.classList.remove('hidden');
    submitBtn.disabled = true;
});

aiBtn.addEventListener('click', () => {
    const latexToCopy = quizData[currentQuestionIndex].questionLatex;
    const promptPrefix = "Giải thích chi tiết bài toán sau và các tính chất được áp dụng, đề bài dạng LaTeX là: ";
    const fullPrompt = promptPrefix + latexToCopy;
    
    navigator.clipboard.writeText(fullPrompt).then(() => {
        alert("Đã sao chép đề bài vào clipboard! Chuẩn bị mở AI Studio...");
        const aiStudioURL = 'https://aistudio.google.com/prompts/new_chat';
        window.open(aiStudioURL, '_blank');
    }).catch(err => {
        console.error('Không thể sao chép: ', err);
        alert('Lỗi! Không thể tự động sao chép.');
    });
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        questionText.textContent = "Bạn đã hoàn thành tất cả các câu hỏi!";
        questionLatex.innerHTML = "🎉 <h2>Chúc mừng!</h2><p>Hãy tải lại trang để có một bộ đề mới nhé!</p> 🎉";
        choicesContainer.innerHTML = '';
        document.getElementById('feedback-section').style.display = 'none';
        document.querySelector('.button-group').style.display = 'none';
        aiBtn.style.display = 'none';
    }
});

window.onload = loadQuestion;