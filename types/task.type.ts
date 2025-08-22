import z from "zod";

export const ZTaskProps = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  dueDate: z.date().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  createdAt: z.date().default(() => new Date()).optional(),
  tags: z.array(z.string()).optional(),
});





export type ITaskProps = z.infer<typeof ZTaskProps>;