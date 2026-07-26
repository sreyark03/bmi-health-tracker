import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/style.css";
import "../css/history.css";

const History = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    latest: null,
    trend: null,
    avgBMI: 0
  });

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/bmi/history")
      .then((res) => {
        setData(res.data);
        calculateStats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const calculateStats = (records) => {
    if (records.length === 0) return;

    const total = records.length;
    const latest = records[0];
    const avgBMI = (records.reduce((sum, record) => sum + parseFloat(record.bmi || 0), 0) / total).toFixed(1);
    
    let trend = "stable";
    if (records.length >= 2) {
      const latestBMI = parseFloat(records[0].bmi);
      const previousBMI = parseFloat(records[1].bmi);
      if (latestBMI > previousBMI) trend = "up";
      else if (latestBMI < previousBMI) trend = "down";
    }

    setStats({ total, latest, trend, avgBMI });
  };

  const getCategoryColor = (category) => {
    const colors = {
      underweight: "#4fc3f7",
      normal: "#81c784",
      overweight: "#ffb74d",
      obese: "#e57373"
    };
    return colors[category?.toLowerCase()] || "#667eea";
  };

  const getCategoryIcon = (category) => {
    const icons = {
      underweight: "🍎",
      normal: "✨",
      overweight: "🏃",
      obese: "💪"
    };
    return icons[category?.toLowerCase()] || "📊";
  };

  const getTrendIcon = () => {
    if (stats.trend === "up") return "📈";
    if (stats.trend === "down") return "📉";
    return "➡️";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="history-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading your history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-container">
      {/* Header Section */}
      <div className="history-header">
        <div className="header-icon">📊</div>
        <h1 className="history-title">BMI History</h1>
        <p className="history-subtitle">Track your health journey over time</p>
      </div>

      {data.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h2 className="empty-title">No Records Found</h2>
          <p className="empty-message">
            You haven't calculated your BMI yet. Start your health journey today!
          </p>
          <button className="main-btn" onClick={() => navigate("/bmi")}>
            Calculate BMI Now
          </button>
        </div>
      ) : (
        <>
          {/* Stats Overview */}
          <div className="stats-overview">
            <div className="stat-card" style={{ animationDelay: '0.1s' }}>
              <div className="stat-icon">📝</div>
              <div className="stat-info">
                <div className="stat-value">{stats.total}</div>
                <div className="stat-label">Total Records</div>
              </div>
            </div>

            <div className="stat-card" style={{ animationDelay: '0.2s' }}>
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <div className="stat-value">{stats.avgBMI}</div>
                <div className="stat-label">Average BMI</div>
              </div>
            </div>

            <div className="stat-card" style={{ animationDelay: '0.3s' }}>
              <div className="stat-icon">{getTrendIcon()}</div>
              <div className="stat-info">
                <div className="stat-value" style={{ textTransform: 'capitalize' }}>
                  {stats.trend}
                </div>
                <div className="stat-label">Trend</div>
              </div>
            </div>

            {stats.latest && (
              <div className="stat-card" style={{ animationDelay: '0.4s' }}>
                <div className="stat-icon">{getCategoryIcon(stats.latest.bmi_category)}</div>
                <div className="stat-info">
                  <div className="stat-value">{stats.latest.bmi}</div>
                  <div className="stat-label">Latest BMI</div>
                </div>
              </div>
            )}
          </div>

          {/* History Timeline */}
          <div className="history-timeline">
            <h2 className="timeline-title">Your Health Timeline</h2>
            
            <div className="timeline-container">
              {data.map((record, index) => (
                <div 
                  key={record.id} 
                  className="timeline-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="timeline-marker" style={{ background: getCategoryColor(record.bmi_category) }}>
                    <span className="timeline-icon">{getCategoryIcon(record.bmi_category)}</span>
                  </div>
                  
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div className="timeline-date">{formatDate(record.created_at)}</div>
                      <div 
                        className="timeline-badge"
                        style={{ 
                          background: getCategoryColor(record.bmi_category),
                          color: record.bmi_category?.toLowerCase() === 'overweight' ? '#2d3561' : 'white'
                        }}
                      >
                        {record.bmi_category}
                      </div>
                    </div>
                    
                    <div className="timeline-stats">
                      <div className="timeline-stat">
                        <span className="stat-icon">📏</span>
                        <span className="stat-text">Height: <strong>{record.height} cm</strong></span>
                      </div>
                      <div className="timeline-stat">
                        <span className="stat-icon">⚖️</span>
                        <span className="stat-text">Weight: <strong>{record.weight} kg</strong></span>
                      </div>
                      <div className="timeline-stat">
                        <span className="stat-icon">📊</span>
                        <span className="stat-text">BMI: <strong>{record.bmi}</strong></span>
                      </div>
                    </div>

                    <div className="timeline-time">
                      {new Date(record.created_at).toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Tip */}
          <div className="progress-tip">
            <div className="tip-icon">💡</div>
            <div className="tip-content">
              <h3 className="tip-title">Keep Track of Your Progress</h3>
              <p className="tip-text">
                Regular BMI tracking helps you monitor your health journey. Aim to check your BMI 
                once a week for the best insights into your progress.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="history-actions">
            <button className="main-btn" onClick={() => navigate("/bmi")}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Calculate New BMI
            </button>
            <button className="main-btn secondary-btn" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default History;