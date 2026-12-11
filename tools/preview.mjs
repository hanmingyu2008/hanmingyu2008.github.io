// Content/layout preview, not a replacement for `bundle exec jekyll build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Liquid } from 'liquidjs';
import MarkdownIt from 'markdown-it';
import YAML from 'yaml';
import mathMarkdown from './math-markdown.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const previewRoot=path.join(root,'.cache','preview');
const config=YAML.parse(fs.readFileSync(path.join(root,'_config.yml'),'utf8'));
const personal=JSON.parse(fs.readFileSync(path.join(root,'_data/personal.json'),'utf8'));
const template=fs.readFileSync(path.join(root,'_layouts/personal.liquid'),'utf8').replace(/{%\s*(?:end)?static_href\s*%}/g,'');
const markdown=new MarkdownIt({html:true}).use(mathMarkdown);
let count=0;
for(const lang of config.languages){
  const prefix=lang===config.default_lang?'':'/'+lang;
  const liquid=new Liquid({strictFilters:true});
  liquid.registerFilter('relative_url',url=>(String(url).startsWith('/assets/')?'':prefix)+url);
  liquid.registerFilter('absolute_url',url=>config.url+prefix+url);
  for(const filename of fs.readdirSync(path.join(root,'_pages',lang))){
    const source=fs.readFileSync(path.join(root,'_pages',lang,filename),'utf8');
    const parts=source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if(!parts)throw new Error('Invalid front matter: '+filename);
    const page=YAML.parse(parts[1]); page.url=page.permalink;
    const context={site:{...config,active_lang:lang,baseurl_root:'',data:{personal},time:new Date()},page};
    const content=markdown.render(liquid.parseAndRenderSync(parts[2],context));
    const html=liquid.parseAndRenderSync(template,{...context,content});
    if(/{[{%]/.test(html))throw new Error('Unrendered Liquid: '+filename);
    const output=path.join(previewRoot,prefix,page.permalink,'index.html');
    fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html);count++;
  }
}
for(const asset of ['assets/css/personal.css','assets/js/personal.js','assets/js/math-config.js','assets/img/personal-icon.svg']){
  const dest=path.join(previewRoot,asset);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,asset),dest);
}
// Include PDF attachments, including newly added files, in local previews.
if(fs.existsSync(path.join(root,'assets/pdf'))){
  fs.mkdirSync(path.join(previewRoot,'assets/pdf'),{recursive:true});
  for(const attachment of fs.readdirSync(path.join(root,'assets/pdf'))){
    if(attachment.endsWith('.pdf'))fs.copyFileSync(path.join(root,'assets/pdf',attachment),path.join(previewRoot,'assets/pdf',attachment));
  }
}
// Check every same-site link/asset, including cross-language links.
let links=0;
function check(dir){for(const name of fs.readdirSync(dir)){const file=path.join(dir,name);if(fs.statSync(file).isDirectory()){check(file);continue;}if(!file.endsWith('.html'))continue;const html=fs.readFileSync(file,'utf8');for(const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){const url=match[1].split('#')[0];const target=path.join(previewRoot,url);if(!fs.existsSync(target))throw new Error('Broken local URL '+url+' in '+file);links++;}}}
check(previewRoot);
console.log(`Rendered ${count} pages; checked ${links} local links and assets. Jekyll build still required for deployment verification.`);
