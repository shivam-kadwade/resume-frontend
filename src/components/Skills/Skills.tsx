function Skills({ skills }: any) {
  return (
    <section className="skills section">
      <h2>Skills</h2>
      {Object.entries(skills).map(([category, items]: any) => (
        <div key={category} className="skill-category">
          <strong className="skill-category-title">{category}</strong>
          <ul>
            {items.map((skill: any) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default Skills;
