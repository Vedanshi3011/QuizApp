import { useEffect, useState } from "react";
function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);

  const decodeHTML = (text) => {
    const parser = new DOMParser();
    return parser.parseFromString(text, "text/html").body.textContent;
  };
useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=5&category=18&type=multiple")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => {
          const options = [...q.incorrect_answers];
          const rand = Math.floor(Math.random() * 4);
          options.splice(rand, 0, q.correct_answer);
          return {
            question: decodeHTML(q.question),
            options: options.map(decodeHTML),
            answer: decodeHTML(q.correct_answer),
          };
        });
        setQuestions(formatted);
        setLoading(false);
      });
  }, []);

  const handleAnswer = (selected) => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }
    const next = currentQ + 1;
    next < questions.length ? setCurrentQ(next) : setShowResult(true);
  };

  if (loading) return <h2>Loading Quiz...</h2>;

  return (
    <div className="container">
      <h1>Quiz Page</h1>

      {showResult ? (
        <div className="result-box">
          <h2>Quiz Completed!</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <p>{score > questions.length / 2 ? "Great job!" : "Better luck next time!"}</p>
          <button 
          className="action-btn"
          onClick={() => {
            setCurrentQ(0);
            setScore(0);
            setShowResult(false);
          }}>Restart Quiz</button>
          <button className="action-btn" onClick={() => window.location.reload()}>Go Home</button>
          <p>Thank you for participating!</p>
          <p>Check out the <a href="/about">About</a> page for more information about this quiz app.</p>
          <p>Happy quizzing!</p>
        </div>
      ) : (
        <div className="quiz-box">
          <h3>Q{currentQ + 1}: {questions[currentQ].question}</h3>
          {questions[currentQ].options.map((option, i) => (
            <button key={i} className="option-btn" onClick={() => handleAnswer(option)}>
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Quiz;