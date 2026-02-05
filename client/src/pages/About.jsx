import React from 'react';
import './About.css';

const About = () => {
  const teamMembers = [
    { initials: 'RK', name: 'Rajesh Kumar', role: 'Founder & CEO', experience: '15+ years in HR' },
    { initials: 'PS', name: 'Priya Singh', role: 'Head of Training', experience: 'Tech Interview Expert' },
    { initials: 'AP', name: 'Amit Patel', role: 'Lead Mentor', experience: '10+ years at Google' },
    { initials: 'SR', name: 'Sneha Reddy', role: 'Career Counselor', experience: 'Placement Specialist' }
  ];

  const stats = [
    { value: '10,000+', label: 'Students Trained' },
    { value: '85%', label: 'Placement Rate' },
    { value: '500+', label: 'Partner Companies' },
    { value: '50,000+', label: 'Mock Interviews' }
  ];

  const features = [
    { 
      icon: '⚙️', 
      title: 'Our Mission', 
      description: 'To empower students and job seekers with the skills and confidence needed to ace interviews and secure their dream jobs.' 
    },
    { 
      icon: '👁️', 
      title: 'Our Vision', 
      description: "To become India's most trusted interview preparation platform, bridging the gap between talent and opportunity." 
    },
    { 
      icon: '🎯', 
      title: 'Our Approach', 
      description: 'Personalized mentoring, real-world mock interviews, and comprehensive skill development programs.' 
    },
    { 
      icon: '🏆', 
      title: 'Our Impact', 
      description: '10,000+ students placed in top companies with an 85% success rate and counting.' 
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container text-center">
          <h1 className="about-title">About PrepHire</h1>
          <p className="about-subtitle">Your trusted partner in career success and interview preparation</p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story-section">
        <div className="container">
          <h2 className="section-title text-center">Our Story</h2>
          <div className="story-content">
            <p>
              PrepHire was founded in 2020 with a simple yet powerful mission: to help job seekers prepare better and perform 
              confidently in interviews. What started as a small initiative has now grown into a comprehensive EdTech platform 
              serving thousands of students across India.
            </p>
            <p>
              We understand the challenges faced by candidates during job interviews - the nervousness, the uncertainty, and the 
              fear of the unknown. That's why we created a platform that simulates real interview environments, provides expert 
              feedback, and builds the confidence needed to succeed.
            </p>
            <p>
              Our team of experienced interviewers from top companies like Google, Amazon, Microsoft, and leading Indian IT firms 
              work tirelessly to ensure that every student gets personalized attention and industry-relevant preparation.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose PrepHire Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title text-center">Why Choose PrepHire?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-container">
                  <span className="feature-icon">{feature.icon}</span>
                  <h3 className="feature-title">{feature.title}</h3>
                </div>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title text-center">Meet Our Team</h2>
          <p className="section-subtitle text-center">Industry experts dedicated to your success</p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">
                  <span className="avatar-initials">{member.initials}</span>
                </div>
                <h4 className="team-name">{member.name}</h4>
                <p className="team-role">{member.role}</p>
                <p className="team-experience">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-icon">P</span>
                <span className="logo-text">PrepHire</span>
              </div>
              <p className="footer-tagline">Prepare. Perform. Get Hired.</p>
              <div className="social-links">
                <a href="#" className="social-link">f</a>
                <a href="#" className="social-link">𝕏</a>
                <a href="#" className="social-link">in</a>
                <a href="#" className="social-link">📷</a>
              </div>
            </div>
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Courses</a></li>
                <li><a href="#">Job Board</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h5>Services</h5>
              <ul>
                <li><a href="#">Mock Interviews</a></li>
                <li><a href="#">Resume Review</a></li>
                <li><a href="#">Interview Guidance</a></li>
                <li><a href="#">Placement Support</a></li>
                <li><a href="#">Corporate Training</a></li>
              </ul>
            </div>
            <div className="footer-contact">
              <h5>Contact Us</h5>
              <p>✉ support@prephire.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 123 Tech Park, Bangalore, Karnataka 560001</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 PrepHire. All rights reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
