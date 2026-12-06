import type { Release } from './platform';
export const discovery = {
  indexable: true,
  origin: 'https://szhjia.github.io/phrase-atlas-releases/',
  title:'词间 Phrase Atlas｜英语听力与逐句跟读',
  description:'词间 Phrase Atlas 是适用于 macOS 和 Windows 的桌面英语听力与逐句跟读应用。按组听音、单句反复练习，配合场景插画和可切换的中文翻译。',
};
export const releases = [
  {
    platform: 'mac',
    label: 'macOS',
    requirements: 'macOS 13.3+',
    architecture: 'Apple 芯片和 Intel 通用',
    build: '最新稳定版',
    extension: 'DMG',
    url: 'https://phrase-atlas-api.xahacktech.com/downloads/desktop/macos/latest',
    installationSteps: [
      ['打开安装包', '双击下载的 DMG 文件。'],
      ['安装词间', '将词间拖入「应用程序」。'],
      ['登录账号', '用已开通的账号登录。'],
    ],
  },
  {
    platform: 'windows',
    label: 'Windows',
    requirements: 'Windows 10 / 11',
    architecture: 'x64',
    build: '最新稳定版',
    extension: 'EXE',
    url: 'https://phrase-atlas-api.xahacktech.com/downloads/desktop/windows/latest',
    installationSteps: [
      ['打开安装包', '双击下载的 EXE 文件。'],
      ['安装词间', '按安装向导完成安装。'],
      ['登录账号', '用已开通的账号登录。'],
    ],
  },
] as const satisfies readonly Release[];
export const questions=[
  ['词间适合怎么练？','先完整听一组，再挑难句反复听、跟读。练熟后关掉中文翻译，再完整听一遍。'],
  ['装好后可以直接开始练习吗？','当前桌面客户端首次使用需要管理员开通的学习账号，并联网获取已发布课件。'],
];
