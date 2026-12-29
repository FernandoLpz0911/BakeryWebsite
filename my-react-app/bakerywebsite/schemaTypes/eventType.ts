import {defineField, defineType} from 'sanity'

export const eventType = defineType({
  name: 'item',
  title: 'Menu Items',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'nameEs',
      title: 'Name in Spanish',
      type: 'string',
      description: 'The Spanish site shows the English name if this is empty.'
    }),
    defineField({
      name: 'description',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'descriptionEs',
      title: 'Description in Spanish',
      type: 'string'
    }),
    defineField({
      name: 'allergens',
      type: 'string',
      description: 'For example: milk, eggs, wheat'
    }),
    defineField({
      name: 'available',
      title: 'On the menu',
      type: 'boolean',
      description: 'Turn this off to hide the item without deleting it.',
      initialValue: true
    }),
    defineField({
      name: 'price',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true, // Enable interactive crop & focus
        metadata: ['lqip', 'palette'] // Optional metadata you can extract
      },
      validation: Rule => Rule.required()
    })
  ],
})