/**
 * 个人信息：首页、履历、导航和页脚都会读取这里。
 * 把下面的示例内容替换成你自己的即可。
 */
export const profile = {
  /** 站点名称（与 src/config.yaml 中的 site.name 保持一致） */
  siteName: 'Jammy 的小窝',
  /** 显示在首页与履历里的名字 */
  name: 'Jammy',
  /** 一句话身份，例如「前端开发者 · 摄影爱好者」 */
  role: '后端开发者 · 摄影爱好者',
  /** 首页大标题下的简介 */
  intro:
    '你好，我是 Jammy。白天写代码，晚上写字和修图。这里是我的数字自留地——记录技术笔记与生活随笔，分享旅行和日常里拍下的照片。',
  /** 所在城市 */
  location: '中国 · 杭州',
  /** 联系邮箱（导航栏「联系我」按钮也会用到） */
  email: 'majunminq@163.com',
  /** GitHub 主页 */
  github: 'https://github.com/majunmin',
  /** 头像图片路径（可选）。留空则显示姓名首字生成的字母头像，例如 '~/assets/images/avatar.jpg' */
  avatar: '',
  /** 页脚与首页展示的社交链接 */
  socials: [
    { label: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/majunmin' },
    { label: '邮箱', icon: 'tabler:mail', href: 'mailto:hello@example.com' },
    { label: 'RSS', icon: 'tabler:rss', href: '/rss.xml' },
  ],
};

/** 站点功能开关：设为 false 可隐藏对应模块的入口与页面。 */
export const features = {
  /** 个人履历页（/resume）：关闭后导航与首页不再显示入口，直接访问会显示 404。 */
  resume: false,
};

export type Profile = typeof profile;
