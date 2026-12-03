import test from 'node:test';
import assert from 'node:assert/strict';
import {detectPlatform} from '../app/platform.ts';
for(const [name,args,want] of [
 ['macOS',['macOS','Macintosh',0], 'mac'],['Windows',['Win32','Windows NT',0], 'windows'],['Chrome UA hints',['Windows','',0,false],'windows'],
 ['iPad desktop mode',['MacIntel','Macintosh',5],null],['iOS',['iPhone','Mobile',5],null],['Android',['Linux','Android Mobile',5],null],['Linux',['Linux x86_64','Linux X11',0],null],['unknown',['','',0],null]
] as const) test(name,()=>assert.equal(detectPlatform(args[0],args[1],args[2],args.length===4?args[3]:undefined),want));
