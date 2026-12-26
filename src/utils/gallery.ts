import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Album = CollectionEntry<'album'>;

export interface AlbumPhoto {
  src: string;
  alt?: string;
  caption?: string;
}

/** 所有相册，按拍摄日期从新到旧排序。 */
export const fetchAlbums = async (): Promise<Album[]> => {
  const albums = await getCollection('album');
  return albums.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
};

/** 相册地址：/gallery/<文件名> */
export const getAlbumSlug = (album: Album): string => album.id;

/** 所有照片总数，用于首页与相册页展示。 */
export const countPhotos = (albums: Album[]): number =>
  albums.reduce((total, album) => total + album.data.photos.length, 0);
