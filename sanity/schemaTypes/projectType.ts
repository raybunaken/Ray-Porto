import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().min(3)
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
      },
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "category",
      title: "Main Category",
      type: "string",
      description: "Kategori utama supaya jenis project langsung kebaca, misalnya NLP Analysis atau Property Data Intelligence.",
      validation: (rule) => rule.required().min(3)
    }),
    defineField({
      name: "mainImage",
      title: "Main Image",
      type: "image",
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: "screenshots",
      title: "Screenshots",
      type: "array",
      description: "Tambahkan 2-3 screenshot untuk ditampilkan di halaman detail project.",
      of: [
        {
          type: "image",
          options: {
            hotspot: true
          }
        }
      ],
      validation: (rule) => rule.max(6)
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required().min(20)
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1)
    }),
    defineField({
      name: "builtIn",
      title: "Built In",
      type: "string",
      description: "Environment atau workspace utama, misalnya Google Colab, Streamlit, atau Python Notebook."
    }),
    defineField({
      name: "projectUrl",
      title: "Project URL",
      type: "url",
      validation: (rule) =>
        rule.uri({
          allowRelative: false,
          scheme: ["http", "https"]
        })
    })
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      subtitle: "category"
    }
  }
});
