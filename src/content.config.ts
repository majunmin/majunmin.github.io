import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    /** Alternative text for the cover image. Leave empty for decorative stock photos. */
    imageAlt: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

/** 相册：每本相册是 src/data/album/ 下的一个 Markdown 文件，照片放在 src/assets/images/gallery/ 里。 */
const albumCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/album' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    location: z.string().optional(),
    /** 相册封面（列表卡片使用），例如 '~/assets/images/gallery/mountains/01-canyon.jpg' */
    cover: z.string(),
    coverAlt: z.string().optional(),
    tags: z.array(z.string()).optional(),
    photos: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string().optional(),
          caption: z.string().optional(),
          /** 拍摄地点名称，例如 "杭州 · 西湖" */
          place: z.string().optional(),
          /** 手动填写 GPS 坐标（图片没有 GPS EXIF 时使用） */
          gps: z
            .object({
              lat: z.number(),
              lng: z.number(),
            })
            .optional(),
          /** 手动填写或覆盖拍摄参数（图片自带 EXIF 时会自动读取） */
          exif: z
            .object({
              camera: z.string().optional(),
              aperture: z.string().optional(),
              shutter: z.string().optional(),
              iso: z.union([z.string(), z.number()]).optional(),
              focalLength: z.string().optional(),
            })
            .optional(),
        })
      )
      .min(1),
  }),
});

export const collections = {
  post: postCollection,
  album: albumCollection,
};
