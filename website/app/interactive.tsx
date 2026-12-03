'use client';
import { useSyncExternalStore } from 'react';
import { detectPlatform, type Platform, type Release } from './platform';

function PlatformIcon({platform}:{platform:Platform}){
  return platform==='mac' ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg>;
}
const subscribe = () => () => {};
const serverPlatform = () => null;
function localPlatform(): Platform|null {
  const nav=navigator as Navigator & {userAgentData?:{platform?:string;mobile?:boolean}};
  return detectPlatform(nav.userAgentData?.platform||nav.platform,nav.userAgent,nav.maxTouchPoints,nav.userAgentData?.mobile);
}
export function DownloadCenter({part,options}:{part:'hero'|'cards';options:Release[]}){
  const platform = useSyncExternalStore(subscribe, localPlatform, serverPlatform);
  if(part==='hero'){
    const recommended=options.find(item=>item.platform===platform);
    return <><div className="hero-actions"><a className="button primary" href={recommended ? '#download-'+recommended.platform : '#download'}>{recommended && <PlatformIcon platform={recommended.platform}/>} {recommended ? '下载 '+recommended.label+' 版' : '选择下载版本'}</a>{recommended && <a className="button secondary" href="#download">查看所有版本</a>}</div><p className="hero-note">macOS 通用版 · Windows x64</p></>;
  }
  return <div className="download-grid">{options.map(item=><article id={'download-'+item.platform} key={item.platform} className="platform-card">
    <div className="platform-heading"><div className="platform-icon"><PlatformIcon platform={item.platform}/></div><div><h3>{item.label}</h3><p>{item.architecture}</p></div>{platform===item.platform&&<span className="recommended">适合本机</span>}</div>
    <p className="build-label">{item.build}</p>
    {item.url ? <a className="button secondary" href={item.url}>获取 {item.extension} 安装包</a> : <span className="button unavailable">暂未提供下载</span>}
  </article>)}</div>;
}
