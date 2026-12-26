import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';
import { profile, features } from './data/site';

export const headerData = {
  links: [
    { text: '首页', href: getPermalink('/') },
    {
      text: '博客',
      href: getBlogPermalink(),
      mega: 'blog',
      links: [
        { text: '博文', href: getBlogPermalink() },
        { text: '分类', href: getPermalink('/category') },
        { text: '标签', href: getPermalink('/tag') },
        { text: '归档', href: getPermalink('/archive') },
      ],
    },
    { text: '相册', href: getPermalink('/gallery') },
    ...(features.resume ? [{ text: '履历', href: getPermalink('/resume') }] : []),
  ],
  actions: [{ text: '联系我', href: `mailto:${profile.email}`, icon: 'tabler:mail' }],
};

export const footerData = {
  links: [
    {
      title: '浏览',
      links: [
        { text: '博客文章', href: getBlogPermalink() },
        { text: '相册', href: getPermalink('/gallery') },
        { text: '文章归档', href: getPermalink('/archive') },
        ...(features.resume ? [{ text: '我的履历', href: getPermalink('/resume') }] : []),
        { text: 'RSS 订阅', href: getAsset('/rss.xml') },
      ],
    },
    {
      title: '关于',
      links: [
        { text: 'GitHub', href: profile.github },
        { text: '给我写信', href: `mailto:${profile.email}` },
        { text: '使用 Astro 构建', href: 'https://astro.build' },
      ],
    },
  ],
  secondaryLinks: [
    { text: '首页', href: getPermalink('/') },
    { text: 'RSS', href: getAsset('/rss.xml') },
  ],
  socialLinks: profile.socials.map(({ label, icon, href }) => ({
    ariaLabel: label,
    icon,
    href: href.startsWith('mailto:') || href.startsWith('http') ? href : getAsset(href),
  })),
  footNote: `
    © ${new Date().getFullYear()} ${profile.siteName} · 用 <a class="text-primary underline-offset-2 hover:underline" href="https://astro.build">Astro</a> 与 <a class="text-primary underline-offset-2 hover:underline" href="https://github.com/arthelokyo/astrowind">AstroWind</a> 搭建
  `,
};
