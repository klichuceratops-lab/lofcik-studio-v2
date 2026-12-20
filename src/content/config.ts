import { defineCollection, z } from 'astro:content';

const mieszkaniaCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    status: z.enum(['dostepne', 'w-przygotowaniu', 'rezerwacja', 'sprzedane']),
    finishStandard: z
      .enum(['do-remontu', 'pod-wykonczenie', 'pod-klucz'])
      .default('pod-klucz'),
    featured: z.boolean().default(false),
    order: z.number().default(10),

    city: z.string().default('Tarnowskie Góry'),
    district: z.string(),
    streetHint: z.string(),

    price: z.number(),
    pricePerM2: z.number().optional(),
    area: z.number(),
    rooms: z.number(),
    floor: z.string(),
    buildingType: z.string(),
    heating: z.string(),
    adminRent: z.string(),
    ownership: z.string().default('Pełna własność z Księgą Wieczystą'),
    completionDate: z.string(),

    coverImage: z.string(),
    floorPlanImage: z.string().optional(),
    beforeImage: z.string().optional(),
    afterImage: z.string().optional(),
    gallery: z.array(
      z.object({
        url: z.string(),
        alt: z.string(),
        room: z.string(),
      })
    ),

    roomBreakdown: z
      .array(
        z.object({
          name: z.string(),
          area: z.number(),
          note: z.string().optional(),
        })
      )
      .optional(),

    highlights: z.array(z.string()),
    renovationScope: z.array(z.string()).default([]),
    toFinishScope: z.array(z.string()).default([]),
    includedEquipment: z.array(z.string()).default([]),
    nearbyPlaces: z.array(
      z.object({
        name: z.string(),
        distance: z.string(),
      })
    ),
  }),
});

export const collections = {
  mieszkania: mieszkaniaCollection,
};
