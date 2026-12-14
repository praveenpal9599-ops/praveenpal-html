import { createElement } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { PassThrough } from 'node:stream';
import App from './App';
export { projects } from './data/site';
export { roles } from './data/roles';
export { getMetadata, siteOrigin } from './components/SEO';
export { cssImages, siteBase } from './lib/runtime';
import { routerBasename } from './lib/runtime';
export function render(path:string):Promise<string>{return new Promise((resolve,reject)=>{const output=new PassThrough();let html='';output.on('data',chunk=>{html+=chunk.toString();});output.on('end',()=>resolve(html));const stream=renderToPipeableStream(createElement(StaticRouter,{location:(routerBasename??'')+path,basename:routerBasename},createElement(App)),{onAllReady(){stream.pipe(output);},onError:reject});});}
