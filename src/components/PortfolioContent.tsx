import { ExternalLink } from "lucide-react";

interface ProjectContentProps {
  project: {
    src: string;
    client: string;
    category: string;
    href?: string;
  };
}

const ProjectContent = ({ project }: ProjectContentProps) => (
  <>
    <img
      src={project.src}
      alt={`Projeto ${project.client}`}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex items-end">
      <div className="w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex justify-between items-end w-full">
          <div>
            <span className="block text-xs text-secondary font-medium uppercase tracking-wider">{project.category}</span>
            <h4 className="text-primary-foreground font-heading font-bold">{project.client}</h4>
          </div>
          {project.href && (
            <div className="bg-secondary text-secondary-foreground p-2 rounded-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 mb-1">
              <ExternalLink size={18} />
            </div>
          )}
        </div>
      </div>
    </div>
  </>
);

export default ProjectContent;
