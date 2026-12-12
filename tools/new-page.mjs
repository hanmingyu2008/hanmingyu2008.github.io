import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import YAML from 'yaml';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);
if(args.includes('--help')||!args.length){
  console.log('npm run page:new -- --slug research/my-topic --title "我的专题" --parent research --math');
  console.log('默认只创建中文详情页。可用 --lang en-us 新建英文框架页；--math 为可选项。');
  process.exit(0);
}
try{
  const options={};
  for(let i=0;i<args.length;i++){
    const key=args[i];
    if(key==='--math'){options.math=true;continue;}
    if(!['--slug','--title','--parent','--lang'].includes(key)||!args[i+1]||args[i+1].startsWith('--'))throw Error('Unknown or incomplete option: '+key);
    options[key.slice(2)]=args[++i];
  }
  if(!options.title?.trim()||!options.slug||!options.parent)throw Error('--slug, --title and --parent are required.');
  for(const value of [options.slug,options.parent])if(!/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(value))throw Error('Use lowercase letters, numbers, hyphens and slashes for slug / parent.');
  const config=YAML.parse(fs.readFileSync(path.join(root,'_config.yml'),'utf8'));
  const selectedLanguage=options.lang||config.default_lang;
  if(!config.languages.includes(selectedLanguage))throw Error('Language is not enabled: '+selectedLanguage);
  const permalink='/'+options.slug+'/';
  const parentUrl='/'+options.parent+'/';
  const pageId=options.slug.replaceAll('/','-');
  const pending={
    'zh-cn':{title:options.title,body:'[内容待补充] 在这里写正文，可以使用标题、链接、图片和数学公式。'},
    'en-us':{title:'[Translation pending] '+options.title,body:'[To be added] Write the English version here.'},
    'ru-ru':{title:'[Перевод будет добавлен] '+options.title,body:'[Будет добавлено] Здесь будет русский текст.'}
  };
  const planned=[];
  for(const lang of [selectedLanguage]){
    const dir=path.join(root,'_pages',lang);
    const pages=fs.readdirSync(dir).filter(f=>f.endsWith('.md')).map(f=>{
      const source=fs.readFileSync(path.join(dir,f),'utf8');
      return YAML.parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
    });
    if(pages.some(p=>p.permalink===permalink))throw Error('This URL already exists: '+permalink);
    const parent=pages.find(p=>p.permalink===parentUrl);
    if(!parent)throw Error('Parent page does not exist for '+lang+': '+parentUrl);
    const target=path.join(dir,pageId+'.md');
    if(fs.existsSync(target))throw Error('File already exists: '+target);
    const text=pending[lang]||pending['en-us'];
    const front={layout:'personal',page_id:pageId,lang,title:options.title,permalink,nav:false,parent_url:parentUrl,parent_title:parent.title,'lang-exclusive':[lang]};
    if(lang===config.default_lang){
      const englishParent=path.join(root,'_pages/en-us');
      if(fs.existsSync(englishParent)){
        const match=fs.readdirSync(englishParent).filter(f=>f.endsWith('.md')).map(f=>YAML.parse(fs.readFileSync(path.join(englishParent,f),'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])).filter(p=>parentUrl.startsWith(p.permalink)).sort((a,b)=>b.permalink.length-a.permalink.length)[0];
        front.english_index=match?match.permalink:'/';
      }
    }
    if(options.math)front.math=true;
    planned.push({target,source:'---\n'+YAML.stringify(front)+'---\n\n'+text.body+'\n'});
  }
  for(const item of planned){fs.writeFileSync(item.target,item.source,{flag:'wx'});console.log(path.relative(root,item.target));}
  console.log(`Add this link to the parent page: [${options.title}]({{ '${permalink}' | relative_url }})`);
  console.log('然后编辑生成的正文，运行 npm run preview 查看。');
}catch(error){console.error(error.message);process.exitCode=1;}
