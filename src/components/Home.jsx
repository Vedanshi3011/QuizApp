import React from "react";

const Home = () => {
  return (
    <div className="container">
      <header>
        <h1>Welcome to the Quiz App</h1>
        <h3>Test your knowledge in a fun and interactive way</h3>
      </header>

      {/* Quiz Illustration */}
      <div className="image-section">
        <img
          src="https://media.istockphoto.com/id/1488144839/vector/quiz-logo-quiz-time-label-with-question-mark-quiz-emblem-for-business-marketing-and.jpg?s=612x612&w=0&k=20&c=eYgHRl9M7FtpLRCS-ZKABj3IU5E62cgGUTCY2HN5JO8="
          alt="Illustration representing quiz concept"
          className="quiz-image"
        />
      </div>

      {/* Sample Quiz Box */}
      <section className="quiz-box">
        <h3>Sample Question:</h3>
        <p>What is the capital of France?</p>
        <div className="options">
          <button className="option-btn">A. Berlin</button>
          <button className="option-btn">B. Madrid</button>
          <button className="option-btn">C. Paris</button>
          <button className="option-btn">D. Rome</button>
        </div>
      </section>

      {/* Sample Result Box */}
      <section className="result-box">
        <h3>Your Score: 8/10</h3>
        <p>Great job! Try again to improve your performance.</p>
      </section>
    </div>
  );
};

export default Home;
