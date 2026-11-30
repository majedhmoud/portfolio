import { projects } from '@/lib/portfolio';
import type { ProjectSlug } from '@/lib/portfolio';

export function ProjectDiagram({
  slug,
  labels,
  description,
}: {
  slug: ProjectSlug;
  labels: string[];
  description: string;
}) {
  const technologies = projects[slug].diagram;

  if (!technologies) {
    return (
      <div className="diagram" role="img" aria-label={description}>
        <div className="diagram-workflow" aria-hidden="true">
          {labels.map((label) => (
            <span className="diagram-node" key={label}>
              {label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`diagram diagram-${slug}`} role="img" aria-label={description}>
      <div className="diagram-grid" dir="ltr" aria-hidden="true">
        {technologies.map((technology, index) => (
          <div className={`diagram-node diagram-node-${index + 1}`} key={technology}>
            <span className="diagram-node-label" dir="auto">
              {labels[index]}
            </span>
            <strong>{technology}</strong>
          </div>
        ))}
        <div className="diagram-connector connector-first" />
        <div className="diagram-connector connector-second" />
        <div className="diagram-connector connector-branch" />
      </div>
    </div>
  );
}
