import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/style.css";
import "../css/bmi.css";

const BMI = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState({ icon: "", title: "", message: "" });
  const navigate = useNavigate();

  // Show motivational popup
  const showMotivationPopup = (icon, title, msg) => {
    setPopupData({ icon, title, message: msg });
    setShowPopup(true);
  };

  // Close popup
  const closePopup = () => {
    setShowPopup(false);
  };

  // Show toast notification
  const showToast = (icon, text) => {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-icon">${icon}</span>
        <span class="toast-text">${text}</span>
      </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  };

  // Create confetti effect
  const createConfetti = () => {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4fc3f7', '#81c784'];
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
      }, i * 30);
    }
  };

  const calculateBMI = async () => {
    setError("");
    setMessage("");
    
    if (!height || !weight) {
      setError("⚠️ Please enter both height and weight");
      showToast("⚠️", "Please fill in all fields");
      return;
    }

    if (height <= 0 || weight <= 0) {
      setError("⚠️ Please enter valid positive numbers");
      showToast("⚠️", "Invalid values entered");
      return;
    }

    const h = height / 100;
    const result = (weight / (h * h)).toFixed(2);
    let cat = "";
    let msg = "";
    let popupIcon = "";
    let popupTitle = "";
    let popupMsg = "";

    if (result < 18.5) {
      cat = "underweight";
      msg = "You're currently underweight. Focus on nutrient-rich foods like nuts, avocados, whole grains, and lean proteins to build healthy body mass. Remember, sustainable weight gain takes time and patience. Consider consulting with a nutritionist for a personalized meal plan.";
      popupIcon = "🍎";
      popupTitle = "Underweight Category";
      popupMsg = "Your BMI is below the healthy range, which means your body might not be getting enough essential nutrients it needs to function optimally. This could lead to weakened immunity, fatigue, and other health concerns. Consider consulting with a nutritionist to develop a meal plan that includes calorie-dense, nutritious foods like nuts, seeds, avocados, whole grains, and lean proteins. Strength training exercises can also help build healthy muscle mass. Remember: your health journey is unique, and small, consistent changes lead to lasting results. Be patient with yourself and celebrate every positive step forward.";
    } else if (result < 25) {
      cat = "normal";
      msg = "Excellent work! Your BMI is in the healthy range. You're doing a fantastic job maintaining your weight and taking care of your body. Continue your balanced diet rich in fruits, vegetables, whole grains, and lean proteins. Stay active with regular exercise, get adequate sleep, and keep prioritizing your mental and physical wellbeing. Consistency is the key to long-term health success!";
      popupIcon = "✨";
      popupTitle = "Perfect Health Range!";
      popupMsg = "Congratulations! Your BMI is in the optimal healthy range (18.5-24.9), which is associated with a lower risk of chronic diseases such as heart disease, diabetes, and certain cancers. This is a testament to your healthy lifestyle choices! To maintain this excellent status, continue eating a balanced diet rich in colorful fruits and vegetables, whole grains, lean proteins, and healthy fats. Stay physically active with at least 150 minutes of moderate exercise or 75 minutes of vigorous exercise weekly. Don't forget the importance of quality sleep (7-9 hours), stress management, and staying hydrated. Keep up the excellent work – you're setting a wonderful example and investing in your long-term health and happiness!";
      createConfetti();
    } else if (result < 30) {
      cat = "overweight";
      msg = "You're in the overweight category, but don't worry – every journey starts with a single step, and you've already taken the first one by checking your BMI. Focus on incorporating more physical activity into your daily routine like taking stairs, going for walks, or trying activities you enjoy. Choose whole foods over processed ones, practice portion control, stay hydrated, and be kind to yourself. Small, sustainable changes will make a big difference over time!";
      popupIcon = "🏃";
      popupTitle = "Overweight Category";
      popupMsg = "Your BMI is slightly above the healthy range (25-29.9), but this is an opportunity for positive transformation! Being overweight can increase the risk of health conditions, but the good news is that losing just 5-10% of your body weight can significantly improve your health markers. Start by making small, manageable adjustments: take the stairs instead of the elevator, go for a 30-minute walk daily, swap sugary drinks for water or herbal tea, fill half your plate with colorful vegetables, and practice mindful eating by eating slowly and stopping when you're satisfied. Consider working with a healthcare provider or registered dietitian who can provide personalized guidance. Remember, this isn't about perfection – it's about progress. Every healthy choice you make is a victory. You've got this – believe in yourself and your ability to create positive change!";
    } else {
      cat = "obese";
      msg = "Your BMI indicates obesity, but remember – you have the power to transform your health, and seeking this information shows you're ready to make positive changes. Start with small, achievable goals: drink more water throughout the day, take short 10-minute walks, reduce portion sizes gradually, and choose one healthier option at each meal. Every positive choice matters and adds up over time. Consider consulting a healthcare professional for personalized guidance and support. You're stronger and more capable than you think – take it one day at a time!";
      popupIcon = "💪";
      popupTitle = "Obesity Category - Time for Action";
      popupMsg = "Your BMI indicates obesity (30 or above), which may increase the risk of serious health conditions including heart disease, type 2 diabetes, high blood pressure, sleep apnea, and certain cancers. However, this is your moment to take control of your health journey, and the fact that you're here shows courage and commitment. The path to wellness begins with self-compassion and realistic, achievable goals. Start by consulting with healthcare professionals – a doctor, registered dietitian, and possibly a therapist – who can create a personalized, safe weight management plan tailored to your unique needs. Focus on gradual lifestyle changes rather than quick fixes: increase your daily movement (even 10-minute walks help), practice mindful eating and portion control, prioritize 7-9 hours of quality sleep, manage stress through meditation or hobbies, and build a support system of friends and family. Remember, sustainable weight loss is typically 1-2 pounds per week. This journey isn't about perfection or rapid transformation – it's about consistent, healthy choices that become lifelong habits. You're capable of amazing transformation. Believe in yourself, be patient, and celebrate every small victory along the way. Take it one day at a time – you've got this!";
    }

    setBmi(result);
    setCategory(cat);
    setMessage(msg);

    // Show motivational popup
    setTimeout(() => {
      showMotivationPopup(popupIcon, popupTitle, popupMsg);
    }, 500);

    // Show toast notification
    showToast("📊", `Your BMI: ${result}`);

    try {
      await axios.post("http://localhost:5001/api/bmi/calculate", {
        height,
        weight,
        bmi: result,
        category: cat
      });
    } catch (error) {
      console.error("Error saving BMI data:", error);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateBMI();
    }
  };

  return (
    <>
      <div className="container">
        <h1 className="title">BMI Calculator</h1>
        <p className="subtitle">Calculate your Body Mass Index and track your health journey</p>

        <div className="input-box">
          {/* Input Section Header */}
          <div className="input-section-header">
            <div className="input-section-icon">📊</div>
            <h3 className="input-section-title">Enter Your Measurements</h3>
            <p className="input-section-subtitle">Provide accurate data for the best results</p>
          </div>

          {/* Height Input */}
          <div className="input-wrapper">
            <span className="input-icon">📏</span>
            <input
              type="number"
              placeholder="Enter your height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              onKeyPress={handleKeyPress}
              min="0"
            />
            <span className="input-unit">cm</span>
          </div>
          <div className="input-helper">
            <span className="input-helper-icon">💡</span>
            <span>Typical range: 140-220 cm</span>
          </div>

          {/* Weight Input */}
          <div className="input-wrapper">
            <span className="input-icon">⚖️</span>
            <input
              type="number"
              placeholder="Enter your weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              onKeyPress={handleKeyPress}
              min="0"
            />
            <span className="input-unit">kg</span>
          </div>
          <div className="input-helper">
            <span className="input-helper-icon">💡</span>
            <span>Typical range: 40-150 kg</span>
          </div>
          
          {error && (
            <div className="error">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Quick Stats */}
          {height && weight && !bmi && (
            <div className="quick-stats">
              <div className="quick-stat-item">
                <div className="quick-stat-label">Height</div>
                <div className="quick-stat-value">{height} cm</div>
              </div>
              <div className="quick-stat-item">
                <div className="quick-stat-label">Weight</div>
                <div className="quick-stat-value">{weight} kg</div>
              </div>
            </div>
          )}
          
          {/* Buttons */}
          <div className="button-container">
            <button className="main-btn btn-primary" onClick={calculateBMI}>
              <span className="btn-icon">🧮</span>
              <span>Calculate BMI</span>
            </button>
            <button className="main-btn btn-secondary" onClick={() => navigate("/history")}>
              <span className="btn-icon">📜</span>
              <span>View History</span>
            </button>
          </div>
        </div>

        {bmi && (
          <div className="bmi-output">
            <p style={{ 
              fontSize: "28px", 
              fontWeight: "800", 
              color: "#2d3561", 
              marginBottom: "20px",
              letterSpacing: "-0.5px"
            }}>
              Your BMI: <span style={{ 
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>{bmi}</span>
            </p>
            <div className="motivation-message">
              <div className="motivation-icon">💙</div>
              <p className="motivation-text">{message}</p>
            </div>
          </div>
        )}

        {category && category !== "normal" && (
          <button
            className="main-btn"
            onClick={() => navigate(`/diet?type=${category}`)}
            style={{ marginTop: "15px" }}
          >
            View Personalized Diet Plan
          </button>
        )}

        {/* BMI Chart */}
        <div className="bmi-chart">
          <h3 style={{ 
            fontSize: "22px", 
            fontWeight: "700", 
            color: "#2d3561", 
            marginBottom: "20px",
            textAlign: "center"
          }}>BMI Reference Chart</h3>
          
          <div className="chart-row underweight">
            <span className="range-label">Underweight</span>
            <span className="range-value">&lt; 18.5</span>
          </div>
          <div className="chart-row normal">
            <span className="range-label">Normal Weight</span>
            <span className="range-value">18.5 – 24.9</span>
          </div>
          <div className="chart-row overweight">
            <span className="range-label">Overweight</span>
            <span className="range-value">25 – 29.9</span>
          </div>
          <div className="chart-row obese">
            <span className="range-label">Obese</span>
            <span className="range-value">≥ 30</span>
          </div>
        </div>
      </div>

      {/* Motivational Popup */}
      {showPopup && (
        <>
          <div className="popup-overlay" onClick={closePopup}></div>
          <div className="motivation-popup show">
            <div className="popup-icon">{popupData.icon}</div>
            <h2 className="popup-title">{popupData.title}</h2>
            <p className="popup-message">{popupData.message}</p>
            <button className="popup-close-btn" onClick={closePopup}>
              Got it!
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default BMI;