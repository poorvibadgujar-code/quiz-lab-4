// ======================================
// PROMPT QUIZZER - A QUIZ GAME
// ======================================


// 1. Quiz Questions Array

const quizQuestions = [

    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },

    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },

    {
        question: "What is 5 + 7?",
        answer: "12"
    },

    {
        question: "Who is known as the Father of Computers?",
        answer: "charles babbage"
    },

    {
        question: "Which language is used for web development along with HTML and CSS?",
        answer: "javascript"
    },

    {
        question: "How many days are there in a week?",
        answer: "7"
    },

    {
        question: "Which is the largest ocean in the world?",
        answer: "pacific ocean"
    },

    {
        question: "What does CPU stand for?",
        answer: "central processing unit"
    },

    {
        question: "Which company developed JavaScript's original implementation?",
        answer: "netscape"
    },

    {
        question: "What is the full form of HTML?",
        answer: "hypertext markup language"
    }

];


// 2. Function to Run the Quiz

function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Display question and take user input
        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n\n" +
            quizQuestions[i].question
        );

        // Handle cancelled input
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Convert answer to lowercase and remove extra spaces
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            alert("Correct Answer! Well done!");

            // Increase score
            score++;

        } else {

            alert(
                "Wrong Answer!\n\n" +
                "Correct Answer: " + quizQuestions[i].answer
            );

        }

    }

    // 3. Display Final Score

    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your Final Score: " + score +
        " out of " + quizQuestions.length +
        "\n\nThank you for playing!"
    );

}
runQuiz();
