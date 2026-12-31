import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { findImage } from '~/utils/images';
import { getPermalink } from '~/utils/permalinks';
import { getFormattedDate } from '~/utils/utils';
import { formatGps, resolvePhotoMeta, type Album, type PhotoGps } from '~/utils/gallery';

/** 足迹点里的一张照片：index 对应相册 photos 数组的下标，用于和照片墙 / 灯箱联动。 */
export interface FootprintPhoto {
  index: number;
  thumb: string;
  caption?: string;
  alt?: string;
  href: string;
}

/** 一个足迹点：同一地点的连续照片合并为一站。 */
export interface FootprintStop {
  place: string;
  gps: PhotoGps;
  photos: FootprintPhoto[];
}

export interface AlbumFootprints {
  albumId: string;
  albumTitle: string;
  date: Date;
  dateText: string;
  stops: FootprintStop[];
}

const photoThumb = async (src: string): Promise<string> => {
  const resolved = await findImage(src);
  if (resolved && typeof resolved === 'object') {
    const meta = resolved as ImageMetadata;
    const optimized = await getImage({ src: meta, width: 240, height: 180, format: 'webp', quality: 75 });
    return optimized.src;
  }
  return typeof resolved === 'string' ? resolved : '';
};

/** 收集一本相册的足迹：按拍摄顺序，把有坐标的照片按地点合并成一站一站。 */
export const collectAlbumFootprints = async (album: Album): Promise<AlbumFootprints> => {
  const stops: FootprintStop[] = [];

  for (const [index, photo] of album.data.photos.entries()) {
    const meta = await resolvePhotoMeta(photo);
    if (!meta.gps) continue;

    const place = meta.place || formatGps(meta.gps) || '未知地点';
    const last = stops[stops.length - 1];
    const sameStop =
      last &&
      last.place === place &&
      Math.abs(last.gps.lat - meta.gps.lat) < 0.01 &&
      Math.abs(last.gps.lng - meta.gps.lng) < 0.01;

    const footprintPhoto: FootprintPhoto = {
      index,
      thumb: await photoThumb(photo.src),
      caption: photo.caption,
      alt: photo.alt || photo.caption || `${album.data.title} 照片 ${index + 1}`,
      href: `${getPermalink(`/gallery/${album.id}`)}#photo-${index}`,
    };

    if (sameStop) {
      last.photos.push(footprintPhoto);
    } else {
      stops.push({ place, gps: meta.gps, photos: [footprintPhoto] });
    }
  }

  return {
    albumId: album.id,
    albumTitle: album.data.title,
    date: album.data.date,
    dateText: getFormattedDate(album.data.date),
    stops,
  };
};

/** 收集所有相册的足迹（相册已按日期从新到旧排序）。 */
export const collectFootprints = async (albums: Album[]): Promise<AlbumFootprints[]> =>
  Promise.all(albums.map(collectAlbumFootprints));

/** 汇总统计：足迹点、目的地（地点名 "·" 前的部分）、照片数。 */
export const footprintStats = (footprints: AlbumFootprints[]) => {
  const stops = footprints.flatMap((item) => item.stops);
  const regions = new Set(stops.map((stop) => stop.place.split('·')[0].trim()));
  return {
    stopCount: stops.length,
    regionCount: regions.size,
    photoCount: stops.reduce((total, stop) => total + stop.photos.length, 0),
  };
};
