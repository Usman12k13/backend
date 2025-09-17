import React from 'react';
import '../CSS/MobileProjects.css';
import Mobile1 from '../assets/images/Fitness.png';
import Mobile2 from '../assets/images/AppCheckout.jpg';
import Mobile3 from '../assets/images/Chatbot.png';

const mobileProjects = [
  {
    title: 'Fitness Tracker App',
    description: 'Track your workouts, calories, and progress with an intuitive mobile interface.',
    image: Mobile1,
    tech: ['React Native', 'Firebase', 'Redux'],
    link: 'https://www.appcoda.com/react-native/' // Real React Native tutorial/project page
  },
  {
    title: 'E-Commerce App',
    description: 'A seamless shopping experience with cart management and secure checkout.',
    image: Mobile2,
    tech: ['Flutter', 'Stripe API', 'Node.js'],
    link: 'https://flutter.dev/docs/cookbook' // Flutter official cookbook with real examples
  },
  {
    title: 'AI Chatbot App',
    description: 'Interact with AI-powered chatbots for support, guidance, and entertainment.',
    image: Mobile3,
    tech: ['React Native', 'OpenAI API', 'MongoDB'],
    link: 'https://openai.com/research/' // OpenAI research/projects page
  }
];

const MobileProjects = () => {
  return (
    <div className="container my-5">

      {/* Hero Section */}
      <div className="text-center mb-5 hero-section py-5 px-3 rounded">
        <h1 className="display-4 fw-bold text-white">Mobile Projects</h1>
        <p className="lead text-white-50">
          Explore our innovative mobile applications designed to enhance productivity, entertainment, and connectivity.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="row g-4">
        {mobileProjects.map((project, idx) => (
          <div key={idx} className="col-md-6 col-lg-4">
            <div className="card h-100 project-card shadow-sm border-0">
              <div className="project-img-wrapper">
                <img
                  src={project.image}
                  className="card-img-top project-img"
                  alt={project.title}
                />
              </div>
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{project.title}</h5>
                <p className="card-text text-muted">{project.description}</p>
                
                {/* Technology Badges */}
                <div className="mb-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="badge bg-info text-dark me-1">{tech}</span>
                  ))}
                </div>

                {/* Ongoing button links to valid websites */}
                <a href={project.link} className="btn btn-primary mt-auto" target="_blank" rel="noopener noreferrer">
                  Ongoing
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-5">
        <h4>Want to see more innovative mobile projects?</h4>
        <p>Contact us to collaborate or explore our full portfolio.</p>
        <a href="/contact" className="btn btn-outline-success btn-lg">Get in Touch</a>
      </div>
    </div>
  );
};

export default MobileProjects;
