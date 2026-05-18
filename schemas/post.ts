import { defineType, defineField } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Wpis',
  type: 'document',
  description:
    "Pamiętaj — bez 'leczy', bez patosu, bez obietnic. Terapia nie zastępuje opieki medycznej.",
  fields: [
    defineField({
      name: 'title',
      title: 'Tytuł',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Data publikacji',
      type: 'datetime',
    }),
    defineField({
      name: 'description',
      title: 'Opis (zajawka)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'body',
      title: 'Treść',
      type: 'array',
      of: [{ type: 'block' }],
      description:
        "Pamiętaj — bez 'leczy', bez patosu, bez obietnic. Pisz o doświadczeniu, nie o efektach.",
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
    },
  },
});
