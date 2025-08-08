import React, { useState } from 'react';
import './App.css';

const Header = ({ name, title }) => {
  return (
    <header className="header">
      <h1 className="header-name">{name}</h1>
      <p className="header-title">{title}</p>
      <nav className="nav">
        <a href="#about" className="nav-link">About</a>
        <a href="#skills" className="nav-link">Skills</a>
        <a href="#contact" className="nav-link">Contact</a>
      </nav>
    </header>
  );
};

const About = ({ bio }) => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-heading">About Me</h2>
      <p className="about-bio">{bio}</p>
    </section>
  );
};

const Skills = ({ skills }) => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-heading">My Skills</h2>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-item">{skill}</li>
        ))}
      </ul>
    </section>
  );
};

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Form Submitted:', {
      name,
      email,
      message,
    });
    setSubmissionStatus('Thank you for your message! I will get back to you soon.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-heading">Contact Me</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <label htmlFor="contactName" className="form-label">Your Name:</label>
        <input
          type="text"
          id="contactName"
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          required
        />
        <label htmlFor="contactEmail" className="form-label">Your Email:</label>
        <input
          type="email"
          id="contactEmail"
          className="form-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
        />
        <label htmlFor="message" className="form-label">Your Message:</label>
        <textarea
          id="message"
          className="form-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message here..."
          rows="5"
          required
        ></textarea>
        <button type="submit" className="submit-button">Send Message</button>
      </form>
      {submissionStatus && <p className="submission-status">{submissionStatus}</p>}
    </section>
  );
};

function App() {
  const profileData = {
    name: "Zubair Ullah",
    title: "Front-end Web Developer & Model | Creative Problem Solver",
    bio: "Passionate about building intuitive and efficient web applications. With a strong foundation in both front-end and back-end technologies, I enjoy transforming complex ideas into seamless user experiences. Always eager to learn new technologies and contribute to innovative projects.",
    skills: [
      "JavaScript", "React", "Node.js", "HTML5", "CSS3", "Git", 
      "C", "C++", "Leader", "Communication", "Teamwork", "Problem Solving", "Agile Methodologies", "Modeling"
    ]
  };

  return (
    <div className="app-container">
      <Header name={profileData.name} title={profileData.title} />
      <main className="main-content">
        <About bio={profileData.bio} />
        <Skills skills={profileData.skills} />
        <Contact />
      </main>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;