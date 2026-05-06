import ProjectCard from "../Components/ProjectCard";


function Projects() {
  return (
    <div>
      <h1>My Projects</h1>

      <ProjectCard
        title="Todo App"
        description="A simple todo app using React"
      />

      <ProjectCard
        title="User Management App"
        description="CRUD app using React and Redux Toolkit"
      />
    </div>
  );
}

export default Projects;