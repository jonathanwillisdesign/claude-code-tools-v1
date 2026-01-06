import { z } from 'zod';

// Persona schema
export const PersonaSchema = z.object({
  name: z.string(),
  age: z.number().optional(),
  occupation: z.string().optional(),
  demographics: z.record(z.string()).optional(),
  goals: z.array(z.string()),
  painPoints: z.array(z.string()),
  behaviors: z.array(z.string()).optional(),
  quote: z.string().optional(),
  technicalContext: z.record(z.string()).optional(),
});

export type Persona = z.infer<typeof PersonaSchema>;

// Journey Map schema
export const JourneyMapSchema = z.object({
  title: z.string(),
  mermaidCode: z.string(),
  description: z.string().optional(),
  phases: z.array(z.object({
    name: z.string(),
    emotionalState: z.number().min(1).max(5).optional(),
    actions: z.array(z.string()).optional(),
    painPoints: z.array(z.string()).optional(),
  })).optional(),
  linkedPersonaId: z.string().optional(),
});

export type JourneyMap = z.infer<typeof JourneyMapSchema>;

// UX Design schema
export const UXDesignSchema = z.object({
  flows: z.array(z.object({
    name: z.string(),
    description: z.string().optional(),
    diagram: z.string().optional(),
  })).optional(),
  informationArchitecture: z.object({
    structure: z.string().optional(),
    navigation: z.array(z.string()).optional(),
  }).optional(),
  interactionSpecs: z.array(z.object({
    interaction: z.string(),
    specification: z.string(),
  })).optional(),
  linkedJourneyMapId: z.string().optional(),
});

export type UXDesign = z.infer<typeof UXDesignSchema>;

// UI Design schema
export const UIDesignSchema = z.object({
  components: z.array(z.object({
    name: z.string(),
    code: z.string().optional(),
    description: z.string().optional(),
  })).optional(),
  styleGuide: z.object({
    colors: z.record(z.string()).optional(),
    typography: z.record(z.string()).optional(),
    spacing: z.record(z.string()).optional(),
  }).optional(),
  linkedUXDesignId: z.string().optional(),
});

export type UIDesign = z.infer<typeof UIDesignSchema>;

// Workflow Step Data
export const WorkflowStepSchema = z.object({
  stepType: z.enum(['persona', 'journey-map', 'ux-design', 'ui-design', 'user-research']),
  data: z.union([PersonaSchema, JourneyMapSchema, UXDesignSchema, UIDesignSchema, z.record(z.any())]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>;

// Project Workflow
export const ProjectWorkflowSchema = z.object({
  projectId: z.string(),
  projectName: z.string().optional(),
  steps: z.record(WorkflowStepSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ProjectWorkflow = z.infer<typeof ProjectWorkflowSchema>;

// Tool Input/Output Schemas

export const SavePersonaInputSchema = z.object({
  projectId: z.string(),
  personaData: PersonaSchema,
});

export const SaveJourneyMapInputSchema = z.object({
  projectId: z.string(),
  journeyMapData: JourneyMapSchema,
});

export const SaveUXDesignInputSchema = z.object({
  projectId: z.string(),
  uxDesignData: UXDesignSchema,
});

export const GetWorkflowContextInputSchema = z.object({
  projectId: z.string(),
  step: z.enum(['persona', 'journey-map', 'ux-design', 'ui-design', 'all']).optional(),
});

export const ResetWorkflowInputSchema = z.object({
  projectId: z.string(),
});
