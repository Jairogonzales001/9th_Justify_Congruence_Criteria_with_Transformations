// Justify Congruence Criteria with Transformations
// Connecting Congruence Theorems to Rigid Transformations
// Standard: MA.912.GR.2.7

// State management
let currentPhase = 1;
let exercisesCompleted = 0;
let independentScore = 0;
let independentAnswered = 0;
const totalIndependent = 10;

// Correct answers for independent practice
// Answer key:
// 1: 'sss' - Three pairs of equal sides = SSS
// 2: 'sas' - Two sides and included angle = SAS
// 3: 'no'  - AAA does NOT guarantee congruence
// 4: 'asa' - Two angles and side between them = ASA
// 5: 'b'   - Rigid transformations preserve size AND shape
// 6: 'b'   - AAA proves triangles are Similar
// 7: 'a'   - In SAS, angle must be between the two sides
// 8: 'aas' - Two angles and non-included side = AAS
// 9: 'a'   - Congruent figures use rigid transformations
// 10: 'yes' - SSS does guarantee congruence
const independentAnswers = {
    1: 'sss',
    2: 'sas',
    3: 'no',
    4: 'asa',
    5: 'b',
    6: 'b',
    7: 'a',
    8: 'aas',
    9: 'a',
    10: 'yes'
};

// Problem descriptions for print results
const problemDescriptions = {
    1: "Three pairs of equal sides → criterion?",
    2: "Two sides and included angle → criterion?",
    3: "Does AAA guarantee congruence?",
    4: "Two angles and side between them → criterion?",
    5: "Rigid transformations preserve what?",
    6: "AAA proves triangles are ___?",
    7: "In SAS, where must the angle be?",
    8: "Two angles and non-included side → criterion?",
    9: "Congruent figures can be mapped using?",
    10: "Does SSS guarantee congruence?"
};

// Answer labels for printing
const answerLabels = {
    1: { sss: 'SSS', sas: 'SAS', asa: 'ASA' },
    2: { sss: 'SSS', sas: 'SAS', aas: 'AAS' },
    3: { yes: 'Yes', no: 'No' },
    4: { sas: 'SAS', asa: 'ASA', aas: 'AAS' },
    5: { a: 'Size only', b: 'Size AND shape' },
    6: { a: 'Congruent', b: 'Similar' },
    7: { a: 'Between the two sides', b: 'Any angle' },
    8: { asa: 'ASA', aas: 'AAS' },
    9: { a: 'Rigid transformations', b: 'Scaling' },
    10: { yes: 'Yes', no: 'No' }
};

// Track student answers for printing
let studentAnswers = {};

// Track which independent problems have been answered
let answeredProblems = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
});

// Navigation functions
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('completed');

        currentPhase++;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update final scores when entering phase 5
        if (currentPhase === 5) {
            updateFinalScores();
        }
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');

        currentPhase--;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

// ========== Exercise 1: SSS Justification ==========
function checkStep1Ex1(answer) {
    const result = document.getElementById('ex1-result1');
    const step1 = document.getElementById('ex1-step1');
    const step2 = document.getElementById('ex1-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'a') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Three sides determine only ONE triangle shape!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex1(answer) {
    const result = document.getElementById('ex1-result2');
    const step2 = document.getElementById('ex1-step2');
    const step3 = document.getElementById('ex1-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'yes') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Same sides = same triangle = can be mapped!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 2: SAS Justification ==========
function checkStep1Ex2(answer) {
    const result = document.getElementById('ex2-result1');
    const step1 = document.getElementById('ex2-step1');
    const step2 = document.getElementById('ex2-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'a') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Two sides + included angle lock in the third side!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex2(answer) {
    const result = document.getElementById('ex2-result2');
    const step2 = document.getElementById('ex2-step2');
    const step3 = document.getElementById('ex2-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'yes') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'SAS determines a unique triangle!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 3: ASA Justification ==========
function checkStep1Ex3(answer) {
    const result = document.getElementById('ex3-result1');
    const step1 = document.getElementById('ex3-step1');
    const step2 = document.getElementById('ex3-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'a') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Angles sum to 180°, so the third is determined!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex3(answer) {
    const result = document.getElementById('ex3-result2');
    const step2 = document.getElementById('ex3-step2');
    const step3 = document.getElementById('ex3-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'yes') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'The side sets the size, angles set the shape!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 4: AAA Does NOT Work ==========
function checkStep1Ex4(answer) {
    const result = document.getElementById('ex4-result1');
    const step1 = document.getElementById('ex4-step1');
    const step2 = document.getElementById('ex4-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Same angles, different sizes = similar, not congruent!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex4(answer) {
    const result = document.getElementById('ex4-result2');
    const step2 = document.getElementById('ex4-step2');
    const step3 = document.getElementById('ex4-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'no') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Rigid transformations preserve size - no scaling!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// Complete exercise and move to next
function completeExercise(exerciseNum) {
    exercisesCompleted++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises completed - enable continue button
        document.getElementById('phase3Next').disabled = false;
    }
}

// ========== Independent Practice ==========
function checkIndependent(problemNum, answer) {
    // Prevent answering twice
    if (answeredProblems[problemNum]) return;
    answeredProblems[problemNum] = true;

    const result = document.getElementById(`ind${problemNum}-result`);
    const correctAnswer = independentAnswers[problemNum];

    // Disable buttons for this problem
    const problemDiv = result.closest('.independent-problem');
    problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    studentAnswers[problemNum] = {
        answer: answerLabels[problemNum][answer],
        correct: answer === correctAnswer,
        correctAnswer: answerLabels[problemNum][correctAnswer]
    };

    if (answer === correctAnswer) {
        result.textContent = '✓';
        result.style.color = '#10b981';
        independentScore++;
    } else {
        result.textContent = '✗';
        result.style.color = '#ef4444';
    }

    independentAnswered++;

    // Update score display
    document.getElementById('independentScore').textContent = independentScore;

    // Check if all problems are completed
    if (independentAnswered === totalIndependent) {
        showFinalScore();
    }
}

function showFinalScore() {
    const finalScoreDiv = document.getElementById('finalScore');
    const finalScoreNumber = document.getElementById('finalScoreNumber');

    finalScoreNumber.textContent = `${independentScore}/${totalIndependent}`;
    finalScoreDiv.style.display = 'block';
    document.getElementById('phase4Next').disabled = false;
}

function updateFinalScores() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${totalIndependent}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/14`;
}

// ========== Print Functions ==========
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    document.body.classList.remove('printing-worksheet');
}

function printResults() {
    // Populate print results
    const resultsContainer = document.getElementById('printIndependentResults');
    resultsContainer.innerHTML = '';

    for (let i = 1; i <= totalIndependent; i++) {
        const answer = studentAnswers[i];
        const div = document.createElement('div');
        div.className = `result-item ${answer && answer.correct ? 'correct' : 'incorrect'}`;

        if (answer) {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Your answer: ${answer.answer} ${answer.correct ? '✓' : '✗ (Correct: ' + answer.correctAnswer + ')'}</span>
            `;
        } else {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Not answered</span>
            `;
        }

        resultsContainer.appendChild(div);
    }

    const overallScore = 4 + independentScore;
    const percentage = Math.round((overallScore / 14) * 100);

    document.getElementById('printFinalScore').textContent = `${overallScore}/14`;
    document.getElementById('printPercentage').textContent = `${percentage}%`;

    document.body.classList.remove('printing-worksheet');
    window.print();
}

function restartLesson() {
    // Reset state
    currentPhase = 1;
    exercisesCompleted = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};
    answeredProblems = {};

    // Reset UI - phases
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset phase dots
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === 0) dot.classList.add('active');
    });

    // Reset exercises
    for (let i = 1; i <= 4; i++) {
        const exercise = document.getElementById(`exercise${i}`);
        exercise.style.display = i === 1 ? 'block' : 'none';

        // Reset steps
        for (let j = 1; j <= 3; j++) {
            const step = document.getElementById(`ex${i}-step${j}`);
            if (step) {
                step.classList.remove('completed', 'active');
                if (j === 1) {
                    step.classList.remove('hidden');
                    step.classList.add('visible', 'active');
                } else {
                    step.classList.add('hidden');
                    step.classList.remove('visible');
                }
                // Re-enable buttons
                step.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
            }
        }

        // Reset result badges
        const result1 = document.getElementById(`ex${i}-result1`);
        const result2 = document.getElementById(`ex${i}-result2`);
        if (result1) { result1.textContent = ''; result1.className = 'result-badge'; }
        if (result2) { result2.textContent = ''; result2.className = 'result-badge'; }
    }

    // Reset independent practice
    for (let i = 1; i <= totalIndependent; i++) {
        const result = document.getElementById(`ind${i}-result`);
        const problemDiv = result.closest('.independent-problem');

        result.textContent = '';
        problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }

    // Reset scores and buttons
    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    // Reset progress
    updateProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
