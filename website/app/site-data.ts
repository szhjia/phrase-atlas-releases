import type { Release } from './platform';
export const discovery = {
  indexable: true,
  origin: 'https://szhjia.github.io/phrase-atlas-releases/',
  title:'词间 Phrase Atlas｜英语听力与逐句跟读',
  description:'词间 Phrase Atlas 是适用于 macOS 和 Windows 的桌面英语听力与逐句跟读应用。按组听音、单句反复练习，配合场景插画和可切换的中文翻译。',
};
export const releases:Release[]=[
  {platform:'mac', label:'macOS', architecture:'Apple Silicon / Intel · 通用版', build:'最新稳定版', extension:'DMG', url:'https://github.com/szhjia/phrase-atlas-releases/releases/latest/download/phrase-atlas-macos-universal.dmg'},
  {platform:'windows', label:'Windows', architecture:'Windows 10 / 11 · x64', build:'最新稳定版', extension:'EXE', url:'https://github.com/szhjia/phrase-atlas-releases/releases/latest/download/phrase-atlas-windows-x64-setup.exe'},
];
export const questions=[
  ['词间适合怎么练？','先完整听一组，再挑难句反复听、跟读。练熟后关掉中文翻译，再完整听一遍。'],
  ['装好后可以直接开始练习吗？','当前桌面客户端首次使用需要管理员开通的学习账号，并联网获取已发布课件。'],
];
