import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="badge">AI Powered Productivity Tool</span>

        <h1>
          Calculate Your
          <span> Meeting Costs </span>
          Instantly
        </h1>

        <p>
          Track employee meeting expenses, optimize productivity,
          and reduce unnecessary costs using intelligent analytics.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Start Calculating</button>
          <button className="secondary-btn">Watch Demo</button>
        </div>

        <div className="stats">
          <div>
            <h3>10K+</h3>
            <p>Meetings Tracked</p>
          </div>

          <div>
            <h3>95%</h3>
            <p>Accuracy</p>
          </div>

          <div>
            <h3>500+</h3>
            <p>Companies</p>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="glass-card">
          <h2>Meeting Summary</h2>

          <div className="summary-item">
            <span>Employees</span>
            <strong>12</strong>
          </div>

          <div className="summary-item">
            <span>Meeting Duration</span>
            <strong>2 Hours</strong>
          </div>

          <div className="summary-item">
            <span>Total Cost</span>
            <strong>$480</strong>
          </div>

          <button>Generate Report</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;