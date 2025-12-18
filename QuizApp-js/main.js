// Data
let questions = [
    "What is 5 + 10?",
    "What is the data type of 'Hello World'?",
    "What is 20 ÷ 4?",
    "What is the data type of true?",
    "What is 7 * 6?"
];

let answers = [
    [10, 15, 20, 25],
    ["Number", "String", "Boolean", "Object"],
    [2, 5, 6, 8],
    ["Number", "String", "Boolean", "Array"],
    [42, 36, 40, 48]
];

let correctAnswers = [1, 1, 1, 2, 0]; // index of correct answer

// Function to ask a question and get answer
function askQuestion(index) {
    console.log(`Question ${index + 1}: ${questions[index]}`);
    for (let i = 0; i < 4; i++) {
    console.log(`${i}: ${answers[index][i]}`);
}

  // Use prompt to get user's answer
    let userAnswer = prompt("Choose an answer number (0-3):");
    if (Number(userAnswer) === correctAnswers[index]) {
    console.log("Correct ");
    return 1; // point
} else {
    console.log(`Wrong  Correct answer: ${answers[index][correctAnswers[index]]}`);
    return 0; // zero point
}
}

// Full Quiz
function runQuiz() {
    let score = 0;
    for (let i = 0; i < questions.length; i++) {
    score += askQuestion(i);
}
console.log(`Quiz finished! Your score: ${score}/${questions.length}`);
}

// Run the quiz
runQuiz();
