import { BackgroundGradient } from "./shadcn-io/background-gradient";
import { CardTitle, CardDescription } from "./card";

interface ProjectCardProps {
  name: string;
  image: string;
  description: string;
  buttonLabel: string;
  link: string;
}

export function ProjectCard({
  name,
  image,
  description,
  buttonLabel,
  link,
}: ProjectCardProps) {
  return (
    <BackgroundGradient className="rounded-[22px] max-w-sm p-4 sm:p-6 bg-white dark:bg-zinc-900">
      <div className="aspect-square rounded-md bg-gray-100 mb-2">
        <img src={image} alt={name} className="h-full w-full rounded-md" />
      </div>
      <CardTitle className="text-sm mb-1">{name}</CardTitle>
      <CardDescription className="text-xs mb-2 line-clamp-3 h-[4.5em] overflow-hidden">
        {description}
      </CardDescription>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex justify-center items-center text-xs w-full bg-black text-white hover:bg-gray-800 py-2 px-4 rounded"
      >
        {buttonLabel}
      </a>
    </BackgroundGradient>
  );
}