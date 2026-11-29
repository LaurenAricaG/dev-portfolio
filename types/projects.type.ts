export interface ProjectPipelineStep {
  name: string;
  tech: string;
  time: string;
  active?: boolean;
}

export interface ProjectPipeline {
  filePath: string;
  statusLabel: string;
  steps: ProjectPipelineStep[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  type?: "FrontEnd" | "BackEnd" | "FullStack";
  category?: string;
  period?: string;
  impact?: string;
  pipeline?: ProjectPipeline;
}
