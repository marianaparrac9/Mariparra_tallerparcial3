import { Link, useParams } from "react-router-dom";
import projectsData from "../data.json";
import type { Project } from "../types/Project";

function ProjectDetail() {
  const { id } = useParams();
  const projectId = Number(id);

  const project = (projectsData as Project[]).find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="container">
        <h2>Proyecto no encontrado</h2>
        <Link to="/" className="btn">
          Volver al dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Detalle del Proyecto</h1>
      <div className="card detail">
        <p>
          <strong>Nombre:</strong> {project.name}
        </p>
        <p>
          <strong>Ubicacion:</strong> {project.location}
        </p>
        <p>
          <strong>Capacidad:</strong> {project.capacity} kWh
        </p>
        <p>
          <strong>Estado:</strong> {project.status}
        </p>
        <p>
          <strong>Descripcion:</strong> {project.description}
        </p>
      </div>

      <Link to="/" className="btn">
        Volver al dashboard
      </Link>
    </div>
  );
}

export default ProjectDetail;
