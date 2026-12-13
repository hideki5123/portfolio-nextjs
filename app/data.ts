type Project = {
  name: string
  description: string
  link: string
  tools: string[]
  id: string
}

type WorkExperience = {
  company: string
  title: string
  roleDetail: string
  start: string
  end: string
  link: string
  id: string
  type?: string
  location?: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'HandTrackingML1',
    description: 'Hand tracking on Magic Leap One using Unity.',
    link: 'https://github.com/hideki5123/HandTrackingML1',
    tools: ['Unity', 'C#'],
    id: 'project1',
  },
  {
    name: 'Test-UIElements',
    description: 'Experiments with Unity’s UI Toolkit.',
    link: 'https://github.com/hideki5123/Test-UIElemetns',
    tools: ['Unity', 'UI Toolkit'],
    id: 'project2',
  },
  {
    name: 'GitAutoMaker',
    description: 'A Windows script that initializes a Git repository and pushes it to GitHub.',
    link: 'https://github.com/hideki5123/GitAutoMaker',
    tools: ['Git', 'Batch'],
    id: 'project3',
  },
  {
    name: 'UnityTemplate',
    description: 'A starting point for new Unity projects.',
    link: 'https://github.com/hideki5123/UnityTemplate',
    tools: ['Unity'],
    id: 'project4',
  },
  {
    name: 'PlayCode',
    description: 'C# examples covering delegates, hashing, and other programming concepts.',
    link: 'https://github.com/hideki5123/PlayCode',
    tools: ['C#'],
    id: 'project5',
  },
  {
    name: 'LookingGlass',
    description: 'A Unity project for Looking Glass displays using HoloPlay.',
    link: 'https://github.com/hideki5123/LookingGlass',
    tools: ['Unity', 'HoloPlay'],
    id: 'project6',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Telexistence Inc.',
    title: 'Executive Vice President',
    roleDetail: 'System and Application Department · Appointed February 2024',
    start: 'Sep 2020',
    end: 'Present',
    link: 'https://tx-inc.com/',
    id: 'work1',
    type: 'Full-time',
    location: 'Tokyo, Japan',
  },
  {
    company: 'Synamon Inc.',
    title: 'Software Engineer',
    roleDetail: 'Enterprise VR development and project management',
    start: 'Oct 2018',
    end: 'Sep 2020',
    link: 'https://synamon.com/',
    id: 'work2',
    type: 'Full-time',
    location: 'Tokyo, Japan',
  },
  {
    company: 'Toyota Motor Corporation',
    title: 'Engineer',
    roleDetail: 'Virtual prototyping and evaluation of in-vehicle electronics',
    start: 'Apr 2017',
    end: 'Sep 2018',
    link: 'https://global.toyota/',
    id: 'work3',
    type: 'Full-time',
    location: 'Aichi, Japan',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Exploring the Intersection of Design, AI, and Design Engineering',
    description: 'How AI is changing the way we design',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-1',
  },
  {
    title: 'Why I left my job to start my own company',
    description:
      'A deep dive into my decision to leave my job and start my own company',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-2',
  },
  {
    title: 'What I learned from my first year of freelancing',
    description:
      'A look back at my first year of freelancing and what I learned',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-3',
  },
  {
    title: 'How to Export Metadata from MDX for Next.js SEO',
    description: 'A guide on exporting metadata from MDX files to leverage Next.js SEO features.',
    link: '/blog/example-mdx-metadata',
    uid: 'blog-4',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    link: 'https://github.com/hideki5123',
  },
  {
    label: 'X',
    link: 'https://x.com/hideki5123',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/hideki-koike-01297114b/',
  },
  {
    label: 'YOUTRUST',
    link: 'https://youtrust.jp/users/f96ae6618c833b47125ab4ab86fa6472',
  },
]

export const EMAIL = 'hdkkik@gmail.com'

export const EDUCATION = {
  university: '東京理科大学',
  universityEn: 'Tokyo University of Science',
  degree: '電子応用工学専攻',
  period: '2015年3月 学士（工学） · 2017年3月 修士（工学）',
}

export const SKILLS = [
  { category: 'プログラミング言語', items: ['C#、TypeScript、Python、C++'] },
  { category: 'フレームワーク・ライブラリ', items: ['.NET、Blazor、React'] },
  { category: '通信・API', items: ['gRPC、WebSocket、REST API、MQTT'] },
  { category: 'クラウド基盤', items: ['Azureでテナント移行を担当。ほかにAWSとGCPの利用経験あり'] },
  { category: '開発ツール', items: ['GitHub、Docker、GitHub Actions、Jenkins、Claude Code、Codex'] },
  { category: 'XR・ロボティクス', items: ['Unity、Unreal Engine、WebRTC、WebXR', 'ROS、ROS 2'] },
  { category: '試作・検証用ハードウェア', items: ['NVIDIA Jetson', 'Raspberry Pi'] },
]
