import React, { useState, useEffect } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";
import { Link } from "react-router-dom";

function Quiz() {
  const MAX_FREE_ATTEMPTS = 3;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  const question = data[index];

  useEffect(() => {
    fetch("http://localhost:8080/api/quiz/attempts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => setAttempts(data.freeAttempts || 0));
  }, []);

  const handleAnswer = (letter) => {
    const updated = [...answers, { letter }];
    setAnswers(updated);

    if (index < data.length - 1) {
      setIndex(index + 1);
    } else {
      calculateMBTI(updated);
    }
  };

  const calculateMBTI = (answers) => {
    const count = { E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0 };
    answers.forEach(a => count[a.letter]++);

    const mbti =
      (count.E >= count.I ? "E" : "I") +
      (count.S >= count.N ? "S" : "N") +
      (count.T >= count.F ? "T" : "F") +
      (count.J >= count.P ? "J" : "P");

    setResult(mbti);
    submitResult(mbti);
  };

  const submitResult = async (mbti) => {
    setLoading(true);

    const res = await fetch(
      `http://localhost:8080/api/quiz/submit?mbtiType=${mbti}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (res.status === 402) {
      setShowLimitModal(true);
      setLoading(false);
      return;
    }

    if (!res.ok) {
      setError("Erreur lors de l'enregistrement");
      setLoading(false);
      return;
    }

    setAttempts(a => a + 1);
    setLoading(false);
  };

  const resetQuiz = () => {
    if (attempts >= MAX_FREE_ATTEMPTS) {
      setShowLimitModal(true);
      return;
    }
    setIndex(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="container">
      <h1>Quiz MBTI</h1>

      {/* 🔢 Numérotation */}
      {!result && (
        <p className="question-counter">
          Question {index + 1} / {data.length}
        </p>
      )}

      {error && <p className="error">{error}</p>}
      {loading && <p>Enregistrement...</p>}

      {result ? (
        <div className="result-box">
          <h2>Votre type MBTI : {result}</h2>

          <button className="retry-btn" onClick={resetQuiz}>
            Refaire ({attempts}/{MAX_FREE_ATTEMPTS})
          </button>

          {/* 🤖 Chatbot plus visible */}
          <Link to="/chatbot" state={{ mbti: result }} className="chatbot-link">
            💬 Parler avec le chatbot d’orientation
          </Link>
        </div>
      ) : (
        <>
          <h3>{question.question}</h3>
          <ul className="answers-list">
            <li onClick={() => handleAnswer(question.aLetter)}>{question.a}</li>
            <li onClick={() => handleAnswer(question.bLetter)}>{question.b}</li>
          </ul>
        </>
      )}

      {/* 🔒 MODAL LIMITE */}
      {showLimitModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>💳 Paiement requis</h2>
            <p>Vous avez utilisé vos 3 tentatives gratuites.</p>

            <div className="modal-actions">
              <button
                className="btn-small btn-pay"
                onClick={() => {
                  setShowLimitModal(false);
                  setShowPaymentForm(true);
                }}
              >
                Payer
              </button>

              <button
                className="btn-small btn-close"
                onClick={() => setShowLimitModal(false)}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💳 MODAL FORMULAIRE DE PAIEMENT */}
      {showPaymentForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>🔐 Paiement sécurisé</h2>

            <input type="text" placeholder="Numéro de carte" />
            <input type="text" placeholder="MM / AA" />
            <input type="text" placeholder="CVV" />

            <button
              className="btn-pay full-width"
              onClick={() => alert("Paiement simulé ✔")}
            >
              Confirmer le paiement
            </button>

            <button
              className="btn-small btn-close"
              onClick={() => setShowPaymentForm(false)}
            >
              Annuler
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
