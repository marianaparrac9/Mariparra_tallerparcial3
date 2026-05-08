import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../types/Project";
import projectsData from "../data.json";

function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState("Todos");

  useEffect(() => {
    setProjects(projectsData as Project[]);
  }, []);

  const filteredProjects =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.status === filter);

  return (
    <div className="container">
      <h1>dashboard solar mari </h1>

      <div className="filterBox">
        <label htmlFor="statusFilter">filtrar por estado: </label>
        <select
          id="statusFilter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="Todos">Todos</option>
          <option value="Activo">Activo</option>
          <option value="Mantenimiento">Mantenimiento</option>
          <option value="Pendiente">Pendiente</option>
        </select>
      </div>

      <div className="cards">
        {filteredProjects.map((project) => (
          <div key={project.id} className="card">
            <h3>{project.name}</h3>
            <p>
              <strong>Ubicacion:</strong> {project.location}
            </p>
            <p>
              <strong>Capacidad:</strong> {project.capacity} kWh
            </p>
            <p>
              <strong>Estado:</strong> {project.status}
            </p>
            <Link to={`/proyecto/${project.id}`} className="btn">
              ver detalle
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
