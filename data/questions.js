const questionsData = [
  {
    prompt: "What is 2 + 2?",
    type: "multiple-choice",
    choices: ["1", "2", "4", "8"],
    correct: 2
  },
  {
    prompt: "Select prime numbers",
    type: "multiple-answer",
    choices: ["2", "3", "4", "6"],
    correct: [0, 1]
  },
  {
    prompt: "The sky is blue?",
    type: "true-false",
    choices: ["True", "False"],
    correct: 0
  }
];

export default questionsData;