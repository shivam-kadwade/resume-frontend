function Projects({ projects }: any) {
  return (
    <section className="projects section">
      <h2>Projects</h2>
      {projects.map((project: any) => (
        <div key={project.name} className="project-card">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p><strong>Tech:</strong> {project.tech.join(", ")}</p>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
          )}
        </div>
      ))}
    </section>
  );
}

export default Projects;
