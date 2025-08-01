// GSAP FLIP

import { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

export default function ProjectDashboard() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(Flip);
  }, []);

  const handleProjectClick = useCallback(async (projectId) => {
    if (isAnimating) return; // Prevent clicks during animation
    
    setIsAnimating(true);
    
    try {
      // 1. Capture current state
      const state = Flip.getState('.project-card');

      // 2. Update state (this triggers re-render)
      setSelectedProject(current => current === projectId ? null : projectId);

      // 3. Animate the change
      await Flip.from(state, {
        duration: 0.6,
        ease: 'power2.inOut',
        scale: true,
        onComplete: () => {
          setIsAnimating(false);
        }
      });
    } catch (error) {
      console.error('Animation error:', error);
      setIsAnimating(false);
    }
  }, [isAnimating]);

  const projects = [
    { 
      id: 1, 
      title: 'E-commerce Platform', 
      status: 'In Progress',
      color: '#3498db',
      description: 'Modern React-based shopping platform with payment integration',
      tech: ['React', 'Node.js', 'MongoDB'],
      progress: 75
    },
    { 
      id: 2, 
      title: 'Mobile Banking App', 
      status: 'Completed',
      color: '#2ecc71',
      description: 'Secure mobile banking application with biometric authentication',
      tech: ['React Native', 'Express', 'PostgreSQL'],
      progress: 100
    },
    { 
      id: 3, 
      title: 'Analytics Dashboard', 
      status: 'Planning',
      color: '#e74c3c',
      description: 'Real-time data visualization dashboard with interactive charts',
      tech: ['Vue.js', 'D3.js', 'Python'],
      progress: 25
    },
    { 
      id: 4, 
      title: 'Learning Management System', 
      status: 'In Progress',
      color: '#f39c12',
      description: 'Comprehensive LMS with video streaming and progress tracking',
      tech: ['Next.js', 'TypeScript', 'Prisma'],
      progress: 60
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return '#2ecc71';
      case 'In Progress': return '#f39c12';
      case 'Planning': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <div ref={containerRef} style={{ 
      padding: '24px', 
      maxWidth: '1200px', 
      margin: '0 auto',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: '700', 
          color: '#2c3e50',
          margin: '0 0 8px 0'
        }}>
          Project Dashboard
        </h1>
        <p style={{ 
          color: '#7f8c8d', 
          fontSize: '1.1rem',
          margin: 0
        }}>
          Click any project to view details
        </p>
      </header>

      {/* Projects Grid */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: selectedProject ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        {projects.map((project) => (
          <article
            key={project.id}
            className="project-card"
            onClick={() => handleProjectClick(project.id)}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              cursor: isAnimating ? 'not-allowed' : 'pointer',
              boxShadow: selectedProject === project.id 
                ? '0 20px 40px rgba(0,0,0,0.1), 0 0 0 2px ' + project.color
                : '0 4px 12px rgba(0,0,0,0.1)',
              border: '1px solid #e1e8ed',
              transition: 'box-shadow 0.2s ease',
              minHeight: selectedProject === project.id ? '400px' : '200px',
              opacity: isAnimating ? 0.7 : 1
            }}
          >
            {/* Project Header */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '16px'
            }}>
              <h3 style={{ 
                margin: 0, 
                color: '#2c3e50',
                fontSize: selectedProject === project.id ? '1.5rem' : '1.25rem'
              }}>
                {project.title}
              </h3>
              <span style={{
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: '500',
                backgroundColor: getStatusColor(project.status) + '20',
                color: getStatusColor(project.status),
                border: `1px solid ${getStatusColor(project.status)}40`
              }}>
                {project.status}
              </span>
            </div>

            {/* Progress Bar */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{
                width: '100%',
                height: '6px',
                backgroundColor: '#ecf0f1',
                borderRadius: '3px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${project.progress}%`,
                  height: '100%',
                  backgroundColor: project.color,
                  borderRadius: '3px',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
              <span style={{
                fontSize: '0.875rem',
                color: '#7f8c8d',
                marginTop: '4px',
                display: 'block'
              }}>
                {project.progress}% Complete
              </span>
            </div>

            {/* Expanded Content */}
            {selectedProject === project.id && (
              <div style={{ 
                borderTop: '1px solid #ecf0f1',
                paddingTop: '16px',
                marginTop: '16px'
              }}>
                <p style={{ 
                  color: '#5a6c7d',
                  lineHeight: '1.6',
                  marginBottom: '16px'
                }}>
                  {project.description}
                </p>
                
                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ 
                    margin: '0 0 8px 0',
                    color: '#2c3e50',
                    fontSize: '0.95rem'
                  }}>
                    Tech Stack:
                  </h4>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {project.tech.map((tech, index) => (
                      <span key={index} style={{
                        padding: '4px 8px',
                        backgroundColor: '#f8f9fa',
                        border: '1px solid #e9ecef',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        color: '#495057'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ 
                  display: 'flex', 
                  gap: '12px',
                  marginTop: '20px'
                }}>
                  <button style={{
                    padding: '8px 16px',
                    backgroundColor: project.color,
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    View Details
                  </button>
                  <button style={{
                    padding: '8px 16px',
                    backgroundColor: 'transparent',
                    color: project.color,
                    border: `1px solid ${project.color}`,
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    Edit Project
                  </button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Footer Info */}
      <div style={{ 
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #e9ecef'
      }}>
        <h4 style={{ margin: '0 0 8px 0', color: '#495057' }}>
          GSAP Flip in Production:
        </h4>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#6c757d' }}>
          <li>Error handling with try/catch</li>
          <li>Animation state management to prevent conflicts</li>
          <li>useCallback for performance optimization</li>
          <li>Proper accessibility with semantic HTML</li>
          <li>Responsive design with CSS Grid</li>
        </ul>
      </div>
    </div>
  );
}
