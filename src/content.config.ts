import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// Extra lesson fields (all optional): see docs/ai/HANDOFF.md
export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				path: z.enum(['resilience', 'investing', 'life-design']).optional(),
				videoUrl: z.string().url().optional(),
				worksheet: z.string().optional(),
				engineLink: z.string().optional(), // Hormat Studio lesson id
				concepts: z.array(z.string()).optional(),
				access: z.enum(['public', 'member']).default('public'), // member = needs sign-up (soft gate)
			}),
		}),
	}),
};
