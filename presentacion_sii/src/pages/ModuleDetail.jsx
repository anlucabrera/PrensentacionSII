import { useParams, Link } from 'react-router-dom';
import { modules } from '../data/modules';

export default function ModuleDetail() {
  const { moduleKey } = useParams();
  const module = modules.find(m => m.key === moduleKey);

  if (!module) { /* muestra “No encontrado” */ }

  return (
    <div className="…">
      <Link to="/" className="…">← Volver al inicio</Link>
      <h1 className="…">{module.title}</h1>
      <p className="…">{module.description}</p>

      {module.tools.map(tool => (
        <section key={tool.key} className="my-8">
          <h2 className="text-2xl font-semibold">{tool.name}</h2>
          <p className="mt-2">{tool.description}</p>
          <img src={tool.image} alt={tool.name} className="w-full rounded-lg my-4" />
          <ul className="list-decimal list-inside">
            {tool.features.map((f,i) => <li key={i}>{f}</li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
