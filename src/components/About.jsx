import React from "react";

const About = () => {
  return (
    <div className="container">
      <header>
        <h1>About the Quiz App</h1>
      </header>

      <section className="about-content">
        <p>
          The Quiz App is an interactive web-based application designed to help users test and improve their general knowledge in a fun and engaging way.
        </p>

        <p>
          This app presents users with multiple-choice questions on various topics. Each quiz session allows users to select answers, view their score, and track their progress.
        </p>

        <p>
          The goal of this project is to create an enjoyable learning experience, whether you're a student preparing for exams or someone who loves quizzes.
        </p>

        <h3>Key Features:</h3>
        <ul>
          <li>User-friendly and responsive interface</li>
          <li>Sample and dynamic quiz questions</li>
          <li>Instant score display</li>
          <li>Encouraging feedback messages</li>
          <li>Future enhancements planned (leaderboard, categories, timer-based quizzes)</li>
        </ul>

        <p>
          This app is built using <strong>React.js</strong> and demonstrates the use of components, props, and state management in modern frontend development.
        </p>
      </section>
    </div>
  );
};

export default About;
