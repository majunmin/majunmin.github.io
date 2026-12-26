/**
 * 履历数据：/resume 页面读取这里。
 * 下面全部是示例内容，按你的真实经历替换即可。
 */
export interface ResumeExperience {
  period: string;
  role: string;
  company: string;
  location?: string;
  summary?: string;
  highlights: string[];
  tags?: string[];
}

export interface ResumeProject {
  name: string;
  role?: string;
  period?: string;
  description: string;
  highlights?: string[];
  tech?: string[];
  href?: string;
}

export interface ResumeEducation {
  period: string;
  school: string;
  degree: string;
  major?: string;
  notes?: string[];
}

export interface ResumeSkillGroup {
  group: string;
  items: string[];
}

export const resume = {
  /** 履历页顶部的几项数字概览 */
  stats: [
    { label: '年开发经验', value: '6' },
    { label: '参与上线项目', value: '20+' },
    { label: '维护开源仓库', value: '8' },
    { label: '拍照的年份', value: '5' },
  ],

  /** 个人简介 */
  summary: [
    '6 年前端开发经验，长期负责中后台与内容型产品的界面开发，喜欢把复杂的需求拆成清晰、可维护、有温度的产品体验。',
    '关注设计系统、性能优化与工程化实践；工作之外，用相机记录旅行和日常，也写一点技术笔记与生活随笔。',
  ],

  experiences: [
    {
      period: '2023.06 — 至今',
      role: '高级前端工程师',
      company: '云帆科技（示例）',
      location: '杭州',
      summary: '负责核心业务中后台与公司级设计系统的建设。',
      highlights: [
        '主导设计系统组件库重构，沉淀 40+ 个基础组件，覆盖 8 条业务线，新页面开发效率提升约 35%。',
        '推动构建工具迁移至 Vite，优化首屏资源与路由拆分，核心页面首屏加载时间从 3.2s 降至 1.9s。',
        '搭建前端错误监控与性能看板，建立线上问题响应流程，平均定位时间缩短一半。',
      ],
      tags: ['TypeScript', 'React', 'Vite', '设计系统'],
    },
    {
      period: '2020.07 — 2023.05',
      role: '前端工程师',
      company: '青柠互动（示例）',
      location: '上海',
      summary: '参与电商小程序、H5 活动页与运营后台的开发。',
      highlights: [
        '负责大促活动页开发与性能优化，活动期间页面可用性保持在 99.9% 以上。',
        '抽象可复用的活动页模板与配置化搭建方案，需求平均交付周期缩短约 30%。',
        '与设计师协作制定移动端组件规范，减少设计走查中的返工。',
      ],
      tags: ['Vue', '小程序', 'H5', '性能优化'],
    },
    {
      period: '2019.03 — 2020.06',
      role: '前端开发实习生',
      company: '星尘工作室（示例）',
      location: '远程',
      summary: '参与企业官网与内容管理系统的开发与维护。',
      highlights: [
        '独立完成多个响应式官网页面，兼容主流浏览器与移动端。',
        '使用 Node.js 编写数据聚合脚本，替代人工整理周报的流程。',
      ],
      tags: ['JavaScript', 'Node.js', '响应式'],
    },
  ] as ResumeExperience[],

  projects: [
    {
      name: 'Jammy 的小窝 · 个人博客',
      role: '设计与开发',
      period: '2026',
      description: '基于 Astro 与 Tailwind CSS 搭建的个人站点，把博客、相册和履历放在一起。',
      highlights: [
        '使用 Astro 内容集合管理文章与相册，Markdown 写作即可发布。',
        '用原生 dialog 实现相册灯箱，不引入第三方库，支持键盘与手势切换。',
      ],
      tech: ['Astro', 'Tailwind CSS', 'TypeScript'],
    },
    {
      name: '组件库与设计规范',
      role: '核心维护者',
      period: '2023 — 2025',
      description: '面向多业务线的 React 组件库，配套 Figma 组件与使用文档。',
      highlights: ['建立语义化 Token 体系，统一明暗主题与品牌色。', '接入自动化视觉回归测试，减少样式回归问题。'],
      tech: ['React', 'TypeScript', 'Storybook', 'CSS Variables'],
    },
    {
      name: '摄影作品整理工具',
      role: '独立开发',
      period: '2024',
      description: '一个本地小工具，用来批量整理照片、读取 EXIF 并生成相册清单。',
      highlights: ['支持按拍摄时间与地点自动分组，一键导出 Markdown 相册配置。'],
      tech: ['Node.js', 'Sharp', 'CLI'],
    },
  ] as ResumeProject[],

  education: [
    {
      period: '2015.09 — 2019.06',
      school: 'XX 大学',
      degree: '本科',
      major: '计算机科学与技术',
      notes: ['主修课程：数据结构、操作系统、计算机网络、人机交互', '校级优秀毕业设计'],
    },
  ] as ResumeEducation[],

  skills: [
    {
      group: '前端开发',
      items: ['HTML / CSS', 'JavaScript', 'TypeScript', 'React', 'Vue', 'Astro'],
    },
    {
      group: '工程化',
      items: ['Vite', 'Webpack', 'Node.js', 'Git', 'CI / CD', '性能优化'],
    },
    {
      group: '设计协作',
      items: ['Figma', '设计系统', '交互动效', '可访问性'],
    },
    {
      group: '其他',
      items: ['摄影与后期', '技术写作', '英语技术文档阅读'],
    },
  ] as ResumeSkillGroup[],

  certificates: [
    { name: '软件设计师（中级）', issuer: '全国计算机技术与软件专业技术资格考试', year: '2018' },
    { name: '大学英语六级（CET-6）', issuer: '教育部考试中心', year: '2017' },
  ],

  languages: [
    { name: '中文', level: '母语' },
    { name: '英语', level: '读写流利，可阅读技术文档与日常交流' },
  ],
};

export type Resume = typeof resume;
