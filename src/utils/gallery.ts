import path from 'node:path';
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import exifr from 'exifr';

export type Album = CollectionEntry<'album'>;

export interface PhotoExif {
  /** 相机品牌与型号，例如 "SONY ILCE-7M4" */
  camera?: string;
  /** 光圈，例如 "f/2.8" */
  aperture?: string;
  /** 快门速度，例如 "1/250s" */
  shutter?: string;
  /** 感光度，例如 "100" */
  iso?: string;
  /** 焦距，例如 "35mm" */
  focalLength?: string;
}

export interface PhotoGps {
  lat: number;
  lng: number;
}

export interface AlbumPhoto {
  src: string;
  alt?: string;
  caption?: string;
  /** 拍摄地点名称，例如 "杭州 · 西湖" */
  place?: string;
  /** 手动指定的 GPS 坐标（图片没有 GPS EXIF 时使用） */
  gps?: PhotoGps;
  /** 手动补充或覆盖拍摄参数（图片自带 EXIF 时会自动读取） */
  exif?: {
    camera?: string;
    aperture?: string;
    shutter?: string;
    iso?: string | number;
    focalLength?: string;
  };
}

/** 照片最终展示的拍摄信息：图片自带的 EXIF + 相册 Markdown 里手动填写的字段。 */
export interface PhotoMeta extends PhotoExif {
  place?: string;
  gps?: PhotoGps;
}

const formatAperture = (value?: number) => (value ? `f/${Number(value.toFixed(1))}` : undefined);

const formatShutter = (value?: number) => {
  if (!value) return undefined;
  if (value >= 1) return `${Number(value.toFixed(1))}s`;
  return `1/${Math.round(1 / value)}s`;
};

const formatCamera = (make?: string, model?: string) => {
  const brand = (make || '').trim();
  const name = (model || '').trim();
  if (!brand && !name) return undefined;
  if (!brand) return name;
  if (!name) return brand;
  return name.toLowerCase().startsWith(brand.toLowerCase()) ? name : `${brand} ${name}`;
};

const localImagePath = (src: string) => {
  if (/^https?:\/\//i.test(src)) return undefined;
  const relative = src.replace(/^~\//, 'src/').replace(/^\//, '');
  return path.join(process.cwd(), relative);
};

/** 读取本地图片自带的 EXIF（相机、光圈、快门、ISO、焦距、GPS）。无数据或读取失败时返回空对象。 */
export const readPhotoExif = async (src: string): Promise<PhotoMeta> => {
  const filePath = localImagePath(src);
  if (!filePath) return {};

  const meta: PhotoMeta = {};
  try {
    const data = await exifr.parse(filePath, {
      pick: ['Make', 'Model', 'FNumber', 'ExposureTime', 'ISO', 'FocalLength'],
    });
    if (data) {
      const camera = formatCamera(data.Make, data.Model);
      if (camera) meta.camera = camera;
      const aperture = formatAperture(data.FNumber);
      if (aperture) meta.aperture = aperture;
      const shutter = formatShutter(data.ExposureTime);
      if (shutter) meta.shutter = shutter;
      if (data.ISO) meta.iso = String(data.ISO);
      if (data.FocalLength) meta.focalLength = `${Math.round(data.FocalLength)}mm`;
    }
  } catch {
    /* ignore unreadable EXIF */
  }

  try {
    const gps = await exifr.gps(filePath);
    if (gps && Number.isFinite(gps.latitude) && Number.isFinite(gps.longitude)) {
      meta.gps = { lat: gps.latitude, lng: gps.longitude };
    }
  } catch {
    /* ignore missing GPS */
  }

  return meta;
};

/** 合并自动读取的 EXIF 与相册 Markdown 里手动填写的字段（手动字段优先）。 */
export const resolvePhotoMeta = async (photo: AlbumPhoto): Promise<PhotoMeta> => {
  const auto = await readPhotoExif(photo.src);
  const manual = photo.exif ?? {};

  return {
    camera: manual.camera ?? auto.camera,
    aperture: manual.aperture ?? auto.aperture,
    shutter: manual.shutter ?? auto.shutter,
    iso: manual.iso !== undefined && manual.iso !== '' ? String(manual.iso) : auto.iso,
    focalLength: manual.focalLength ?? auto.focalLength,
    gps: photo.gps ?? auto.gps,
    place: photo.place,
  };
};

/** 把 GPS 坐标格式化为 "30.2467° N, 120.2100° E"。 */
export const formatGps = (gps?: PhotoGps): string | undefined => {
  if (!gps) return undefined;
  const lat = `${Math.abs(gps.lat).toFixed(4)}° ${gps.lat >= 0 ? 'N' : 'S'}`;
  const lng = `${Math.abs(gps.lng).toFixed(4)}° ${gps.lng >= 0 ? 'E' : 'W'}`;
  return `${lat}, ${lng}`;
};

/** 地图链接（OpenStreetMap）。 */
export const getGpsMapUrl = (gps?: PhotoGps): string | undefined =>
  gps ? `https://www.openstreetmap.org/?mlat=${gps.lat}&mlon=${gps.lng}#map=14/${gps.lat}/${gps.lng}` : undefined;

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
