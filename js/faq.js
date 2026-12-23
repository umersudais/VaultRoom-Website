
document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(question => {
    const answer = question.nextElementSibling;

    if (!answer || !answer.classList.contains("faq-answer")) return;

    question.setAttribute("aria-expanded", "false");
    answer.hidden = true;

    question.addEventListener("click", () => {
      const isOpen = question.getAttribute("aria-expanded") === "true";

      questions.forEach(otherQuestion => {
        const otherAnswer = otherQuestion.nextElementSibling;

        if (
          otherAnswer &&
          otherAnswer.classList.contains("faq-answer")
        ) {
          otherQuestion.setAttribute("aria-expanded", "false");
          otherAnswer.hidden = true;
        }
      });

      if (!isOpen) {
        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
});
