// Questions for the quiz
const quizQuestions = [
    { question: "Which language is used to create web page structure?", answer: "html" },
    { question: "What does CPU stand for?", answer: "central processing unit" },
    { question: "Which symbol is used to comment in JavaScript?", answer: "//" },
    { question: "Which language is known as the language of AI?", answer: "python" },
    { question: "How many bits are there in one byte?", answer: "8" },
    { question: "Which keyword is used to declare a constant in JavaScript?", answer: "const" }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize score

    for (let i = 0; i < quizQuestions.length; i++) {
        // Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // Check answer (case-insensitive and trimmed)
        if (userAnswer && userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
            alert("Correct!");
            score++;
        } else {
            alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    // Show final score
    alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

runQuiz();