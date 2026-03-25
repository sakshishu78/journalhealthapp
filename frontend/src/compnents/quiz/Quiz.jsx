import React, { useState } from 'react';
import Loader from 'react-js-loader';
import Navbar from '../navbar/Navbar';
import './Quiz.css';

const GROQ_KEY = process.env.REACT_APP_API_KEY;

const questions = [
  "How often have you felt down, depressed, or hopeless in the past two weeks?",
  "How often do you feel little interest or pleasure in doing things?",
  "How often do you feel nervous, anxious, or on edge?",
  "How often do you have trouble relaxing?",
  "How often do you feel so restless that it is hard to sit still?",
  "How often do you feel fatigued or have little energy?",
  "How often do you feel bad about yourself, or that you are a failure or have let yourself or your family down?",
  "How often do you have trouble concentrating on things, such as reading the newspaper or watching television?",
  "How often do you feel afraid, as if something awful might happen?",
  "How often do you have trouble falling or staying asleep, or sleeping too much?",
  "How often do you feel easily annoyed or irritable?",
  "How often do you experience physical symptoms such as headaches, stomachaches, or muscle pain?",
  "How often do you feel disconnected or detached from reality or your surroundings?",
  "How often do you find it difficult to control your worry?",
  "How often do you avoid social situations due to fear of being judged or embarrassed?",
];

const options = ["Not at all", "Several days", "More than half the days", "Nearly every day"];

const Quiz = () => {
  const [answers, setAnswers]           = useState(Array(questions.length).fill(''));
  const [result, setResult]             = useState(null);
  const [loading, setLoading]           = useState(false);
  const [hoveredOption, setHoveredOption] = useState(null);

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const prompt = `Analyze the following mental health quiz answers and generate a short summary regarding the persons mental health and what can he do, use points and headings and generate answer separated by paragraphs, also give a space between different paragraphs:\n\n${questions.map((q, i) => `${i + 1}. ${q} ${answers[i]}`).join('\n')}`;

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are a compassionate mental health analyst. Analyze quiz responses and provide helpful, empathetic summaries with actionable suggestions.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 1024,
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Groq API error');

      let text = data.choices[0].message.content;
      text = text.replace(/\*\*(.*?)\*\*/g, '$1');
      setResult(text);
    } catch (error) {
      console.error('Error analyzing answers:', error);
      setResult('An error occurred while analyzing the answers.');
    } finally {
      setLoading(false);
    }
  };

  const answeredCount = answers.filter(a => a !== '').length;
  const progress = Math.round((answeredCount / questions.length) * 100);

  return (
    <>
      <Navbar />
      <div className="quiz-wrapper">
        <div className="quiz-container">

          {/* Header */}
          <div className="quiz-header">
            <div className="quiz-header-top">
              <div className="quiz-logo-dot" />
              <span className="quiz-label">Mental Wellness Assessment</span>
            </div>
            <h1 className="quiz-title">How are you feeling?</h1>
            <p className="quiz-subtitle">
              Answer honestly — your responses are private and used only to generate personalized insights.
            </p>
            {/* Progress */}
            <div className="quiz-progress-row">
              <span className="quiz-progress-text">{answeredCount} of {questions.length} answered</span>
              <span className="quiz-progress-pct">{progress}%</span>
            </div>
            <div className="quiz-progress-bar">
              <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Questions */}
          <div className="quiz-questions">
            {questions.map((question, index) => (
              <div key={index} className="quiz-question-card">
                <div className="quiz-question-top">
                  <span className="quiz-question-num">{String(index + 1).padStart(2, '0')}</span>
                  <p className="quiz-question-text">{question}</p>
                </div>
                <div className="quiz-options">
                  {options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className={`quiz-option ${answers[index] === option ? 'quiz-option-selected' : ''}`}
                      onMouseEnter={() => setHoveredOption(`${index}-${optionIndex}`)}
                      onMouseLeave={() => setHoveredOption(null)}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        checked={answers[index] === option}
                        onChange={() => handleChange(index, option)}
                        className="quiz-radio"
                      />
                      <span className="quiz-option-dot" />
                      <span className="quiz-option-label">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Submit */}
          <div className="quiz-submit-row">
            <button
              onClick={handleSubmit}
              className="quiz-submit-btn"
              disabled={answeredCount < questions.length || loading}
            >
              {loading ? 'Analyzing...' : answeredCount < questions.length ? `Answer all questions (${questions.length - answeredCount} left)` : 'Get My Analysis'}
            </button>
          </div>

          {/* Loader */}
          {loading && (
            <div className="quiz-loader">
              <Loader type="spinner-cub" bgColor="#38bdf8" color="#38bdf8" size={60} />
              <p className="quiz-loader-text">Analyzing your responses...</p>
            </div>
          )}

          {/* Result */}
          {!loading && result && (
            <div className="quiz-result">
              <div className="quiz-result-header">
                <div className="quiz-result-dot" />
                <h2 className="quiz-result-title">Your Analysis</h2>
              </div>
              <p className="quiz-result-text">{result}</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default Quiz;