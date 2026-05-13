import { useState } from "react";
import "./App.css";

function App() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "What is React?",
      answer:
        "React is a JavaScript library used to build user interfaces."
    },
    {
      question: "What is useState in React?",
      answer:
        "useState is a React Hook that helps store and update data inside a component."
    },
    {
      question: "What is JSX?",
      answer:
        "JSX lets us write HTML-like code inside JavaScript."
    },
    {
      question: "Why do we use components?",
      answer:
        "Components help us split the UI into small reusable parts."
    }
  ];

  const handleToggle = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="container">
      <h1>FAQ Accordion</h1>

      {faqData.map((item, index) => (
        <div className="faq-box" key={index}>
          <div
            className="question"
            onClick={() => handleToggle(index)}
          >
            <h3>{item.question}</h3>

            <span>
              {openIndex === index ? "-" : "+"}
            </span>
          </div>

          {openIndex === index && (
            <p className="answer">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;