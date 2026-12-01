import React from "react";
import { useParams, Link } from "react-router-dom";
import projectsData from "../../Utils/ProjectData";
import "./ProjectDetailPage.css";

const ProjectDetailPage = ({ isEnglish }) => {
  const { id } = useParams();
  
  const lang = isEnglish ? 'EN' : 'PT';

  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="error-page">
        <h1>{isEnglish ? "Project not found" : "Projeto não encontrado"}</h1>
        <Link to="/" className="back-link">
          {isEnglish ? "Back to Home" : "Voltar para Home"}
        </Link>
      </div>
    );
  }

  const title = typeof project.title === 'string' ? project.title : project.title[lang];

  const renderWithBold = (text) => {
    if (!text) return null;
    // Separa o texto onde tem **
    const parts = text.split(/(\*\*.*?\*\*)/g)
    
    return parts.map((part, index) => {
      // Se a parte começar e terminar com **, a gente tira os asteriscos e coloca a tag <strong>
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} style={{ color: 'var(--purple-light)' }}>{part.slice(2, -2)}</strong>
      }
      return part; // Se não, retorna o texto normal
    })
  }
  return (
    <div className="project-detail-container">
      <Link to="/" className="back-button">
        ← Home
      </Link>

      <header className="detail-header">
        <h1 className="detail-title">{title}</h1>
        {project.subtitle && (          
          <p className="detail-subtitle">{project.subtitle[lang]}</p>
        )}

        <div className="detail-tags">
          {project.tags.map((tag, index) => (
            <span key={index} className="tag-badge">
              {tag}
            </span>
          ))}
        </div>
      </header>
      
      <img
        src={project.coverImage}
        alt={title}
        className="detail-main-image"
      />

      <main className="detail-main-content">
        <section className="description-section">          
          <h2>{isEnglish ? "About the Project" : "Sobre o Projeto"}</h2>
                    
          <p className="project-description-text">
            {renderWithBold(project.fullDescription[lang])}
          </p>

          <div className="project-links">
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noreferrer">
                {project.liveLabel?.[lang] ?? (isEnglish ? "View on App Store" : "Ver na App Store")}
              </a>
            )}
            {project.repoLink && (
              <a href={project.repoLink} target="_blank" rel="noreferrer">
                {isEnglish ? "View Code" : "Ver Código"}
              </a>
            )}
          </div>
        </section>
        
        <aside className="detail-sidebar">
          {project.team && project.team.length > 0 && (
            <section className="team-section">
              {/* Traduzindo os títulos fixos */}
              <h3>{isEnglish ? "Team" : "Equipe"}</h3>
              <ul>
                {project.team.map((member) => {
                  const label = (
                    <>
                      <strong>{member.name}</strong>
                      {member.role && ` - ${member.role}`}
                    </>
                  );

                  return (
                    <li key={member.name}>
                      {member.link ? (
                        <a href={member.link} target="_blank" rel="noreferrer">
                          {label}
                        </a>
                      ) : label}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </aside>
      </main>
      
      <section className="gallery-section">
        {/* Traduzindo os títulos fixos */}
        <h3>{isEnglish ? "Gallery" : "Galeria"}</h3>
        <div className="gallery-grid">
          {project.media &&
            project.media.map((item, index) => {
              const src = typeof item.src === "string" ? item.src : item.src[lang];
              if (!src) return null;

              if (item.type === "image") {
                return (
                  <img
                    key={index}
                    src={src}
                    // Lendo a tag alt de acessibilidade dinamicamente
                    alt={item.alt[lang]}
                    className="gallery-item"
                  />
                );
              }
              if (item.type === "video") {
                return (
                  <video
                    key={index}
                    className="gallery-item"
                    controls
                    preload="metadata"
                    aria-label={item.alt[lang]}
                  >
                    <source src={src} type="video/mp4" />
                    {isEnglish ? "Your browser does not support video playback." : "Seu navegador não suporta reprodução de vídeo."}
                  </video>
                );
              }
              return null;
            })}
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailPage;
