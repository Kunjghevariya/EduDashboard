export const calculateScore = (questions, answers) => {
  let score = 0;

  questions.forEach((question) => {
    const submittedAnswer = answers.find(
      (a) => a.questionId === question.id
    );

    if (
      submittedAnswer &&
      submittedAnswer.answer === question.correctAnswer
    ) {
      score += 1;
    }
  });

  return score;
};