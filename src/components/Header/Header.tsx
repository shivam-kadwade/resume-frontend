function Header({ basics }: any) {
  return (
    <section className="resume-header section">
      <h1>{basics.name}</h1>
      <h2>{basics.title}</h2>
      <p>{basics.summary}</p>
      <div className="links">
        <a href={basics.links.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a> |{' '}
        <a href={basics.links.github} target="_blank" rel="noopener noreferrer">GitHub</a> |{' '}
        <a href={basics.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}

export default Header;
