import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../css/style.css";
import "../css/diet.css";

const Diet = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const type = params.get("type");
  const [dietList, setDietList] = useState([]);
  const [categoryInfo, setCategoryInfo] = useState({});

  const dietPlans = {
    underweight: {
      title: "Weight Gain Diet Plan",
      description: "Nutrient-dense foods to help you build healthy body mass and reach your ideal weight safely.",
      icon: "🍎",
      color: "#4fc3f7",
      tips: [
        "Eat 5-6 small meals throughout the day",
        "Include protein in every meal",
        "Choose nutrient-dense, calorie-rich foods",
        "Stay hydrated with smoothies and shakes"
      ],
      items: [
        {
          name: "Banana Milkshake",
          calories: "~350 kcal",
          description: "Rich in potassium and natural sugars for energy",
          time: "Breakfast"
        },
        {
          name: "Rice + Paneer Bowl",
          calories: "~500 kcal",
          description: "Complete protein with complex carbohydrates",
          time: "Lunch"
        },
        {
          name: "Peanut Butter Sandwich",
          calories: "~300 kcal",
          description: "Healthy fats and protein for sustained energy",
          time: "Snack"
        },
        {
          name: "Oats with Nuts & Honey",
          calories: "~400 kcal",
          description: "Fiber-rich with healthy fats and natural sweetness",
          time: "Breakfast"
        },
        {
          name: "Eggs & Avocado Toast",
          calories: "~380 kcal",
          description: "High-quality protein with heart-healthy fats",
          time: "Breakfast"
        }
      ]
    },
    overweight: {
      title: "Weight Loss Diet Plan",
      description: "Balanced, low-calorie meals to help you achieve sustainable weight loss while staying energized.",
      icon: "🥗",
      color: "#ffb74d",
      tips: [
        "Practice portion control at every meal",
        "Drink water before meals",
        "Fill half your plate with vegetables",
        "Avoid sugary drinks and processed foods"
      ],
      items: [
        {
          name: "Green Salad Bowl",
          calories: "~150 kcal",
          description: "Fiber-rich greens with vitamins and minerals",
          time: "Lunch"
        },
        {
          name: "Apple / Papaya / Watermelon",
          calories: "~80 kcal",
          description: "Natural sweetness with high water content",
          time: "Snack"
        },
        {
          name: "Sprouts & Lemon Mix",
          calories: "~100 kcal",
          description: "Protein-packed with vitamin C boost",
          time: "Breakfast"
        },
        {
          name: "Boiled Vegetable Soup",
          calories: "~120 kcal",
          description: "Warm, filling, and nutrient-dense",
          time: "Dinner"
        },
        {
          name: "Oats with Chia Seeds",
          calories: "~200 kcal",
          description: "Keeps you full with omega-3 fatty acids",
          time: "Breakfast"
        }
      ]
    },
    obese: {
      title: "Medical Weight Management Plan",
      description: "Low-calorie, high-nutrition meals designed to support significant weight loss under guidance.",
      icon: "💪",
      color: "#e57373",
      tips: [
        "Consult with a healthcare provider regularly",
        "Track your daily calorie intake",
        "Combine diet with regular physical activity",
        "Get adequate sleep (7-9 hours)"
      ],
      items: [
        {
          name: "Low-Calorie Vegetable Soup",
          calories: "~100 kcal",
          description: "Nutrient-rich, filling, and metabolism-boosting",
          time: "Dinner"
        },
        {
          name: "Steamed Broccoli + Carrots",
          calories: "~80 kcal",
          description: "High in fiber and essential vitamins",
          time: "Lunch"
        },
        {
          name: "Fruit Bowl (No Banana)",
          calories: "~120 kcal",
          description: "Antioxidants and natural sugars for energy",
          time: "Snack"
        },
        {
          name: "Green Tea + Nuts",
          calories: "~150 kcal",
          description: "Metabolism boost with healthy fats",
          time: "Snack"
        },
        {
          name: "Multigrain Roti + Veg Sabji",
          calories: "~250 kcal",
          description: "Complex carbs with nutrient-dense vegetables",
          time: "Dinner"
        }
      ]
    }
  };

  useEffect(() => {
    if (type && dietPlans[type]) {
      setCategoryInfo(dietPlans[type]);
      setDietList(dietPlans[type].items);
    }
  }, [type]);

  return (
    <div className="diet-container">
      {dietList.length > 0 ? (
        <>
          {/* Header Section */}
          <div className="diet-header">
            <div className="diet-icon-large">{categoryInfo.icon}</div>
            <h1 className="diet-title">{categoryInfo.title}</h1>
            <p className="diet-description">{categoryInfo.description}</p>
          </div>

          {/* Tips Section */}
          <div className="tips-section">
            <h2 className="tips-title">💡 Essential Tips</h2>
            <div className="tips-grid">
              {categoryInfo.tips?.map((tip, index) => (
                <div key={index} className="tip-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <span className="tip-number">{index + 1}</span>
                  <p className="tip-text">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Diet Cards Section */}
          <div className="diet-cards-section">
            <h2 className="section-title">📋 Your Personalized Meal Plan</h2>
            <div className="diet-cards-grid">
              {dietList.map((item, index) => (
                <div 
                  key={index} 
                  className="diet-card"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    borderLeftColor: categoryInfo.color
                  }}
                >
                  <div className="meal-time-badge" style={{ background: categoryInfo.color }}>
                    {item.time}
                  </div>
                  <h3 className="meal-name">{item.name}</h3>
                  <div className="meal-calories">{item.calories}</div>
                  <p className="meal-description">{item.description}</p>
                  <div className="meal-footer">
                    <button className="add-to-plan-btn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      Add to Plan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Note Section */}
          <div className="important-note">
            <div className="note-icon">⚠️</div>
            <div className="note-content">
              <h3 className="note-title">Important Note</h3>
              <p className="note-text">
                This diet plan is a general guideline. Always consult with a registered dietitian or healthcare 
                provider before making significant changes to your diet, especially if you have existing health 
                conditions. Individual nutritional needs vary based on age, gender, activity level, and health status.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="main-btn" onClick={() => navigate("/bmi")}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Recalculate BMI
            </button>
            <button className="main-btn secondary-btn" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </>
      ) : (
        <div className="error-state">
          <div className="error-icon">❌</div>
          <h2 className="error-title">Invalid Diet Category</h2>
          <p className="error-message">
            We couldn't find a diet plan for this category. Please calculate your BMI first to get personalized recommendations.
          </p>
          <button className="main-btn" onClick={() => navigate("/bmi")}>
            Calculate BMI
          </button>
        </div>
      )}
    </div>
  );
};

export default Diet;