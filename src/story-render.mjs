import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const raw=readFileSync('src/stories.txt','utf8').trim();
export const stories=Object.fromEntries(raw.split(/^@/m).filter(Boolean).map(x=>{const [route,...lines]=x.trim().split('\n'); return [route.trim(),lines.filter(Boolean).map(line=>{const [heading,steps,paragraph]=line.split('|');return {heading,steps:steps.split(' / '),paragraph}})]}));
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const escPath=p=>p.replace(/^\/|\/$/g,'').replaceAll('/','-');
const linkMap={
'/services/':['/portfolio/','/services/seo/','/services/growth-strategy/'],
'/services/seo/':['/industries/restaurants/','/resources/seo-audit-roadmap/','/portfolio/seo/'],
'/services/google-ads/':['/industries/ecommerce/','/resources/paid-media-audit/','/portfolio/google-ads/'],
'/services/meta-ads/':['/industries/ecommerce/','/services/server-side-tracking/','/portfolio/meta-ads/'],
'/services/paid-social/':['/services/meta-ads/','/resources/paid-media-audit/','/portfolio/meta-ads/'],
'/services/server-side-tracking/':['/services/ga4-analytics/','/resources/measurement-checklist/','/services/meta-ads/'],
'/services/ga4-analytics/':['/resources/measurement-checklist/','/services/server-side-tracking/','/services/conversion-optimization/'],
'/services/conversion-optimization/':['/services/google-ads/','/resources/customer-journey-audit/','/services/ga4-analytics/'],
'/services/growth-strategy/':['/about/','/services/ga4-analytics/','/contact/'],
'/industries/':['/services/growth-strategy/','/services/seo/','/portfolio/'],
'/industries/restaurants/':['/services/seo/','/services/google-ads/','/portfolio/#seo-projects'],
'/industries/food-ordering/':['/industries/restaurants/','/services/ga4-analytics/','/portfolio/'],
'/industries/ecommerce/':['/services/conversion-optimization/','/services/meta-ads/','/portfolio/#seo-projects'],
'/industries/travel/':['/services/seo/','/services/google-ads/','/portfolio/#seo-projects'],
'/industries/real-estate/':['/services/seo/','/services/meta-ads/','/contact/'],
'/industries/edtech/':['/services/seo/','/services/paid-social/','/contact/'],
'/about/':['/certifications/','/portfolio/','/services/'],
'/portfolio/':['/portfolio/google-ads/','/portfolio/#seo-projects','/about/'],
'/portfolio/meta-ads/':['/services/paid-social/','/services/server-side-tracking/','/services/meta-ads/'],
'/portfolio/google-ads/':['/services/google-ads/','/services/ga4-analytics/','/contact/'],
'/portfolio/seo/':['/services/seo/','/resources/seo-audit-roadmap/','/portfolio/#seo-projects'],
'/certifications/':['/about/','/portfolio/','/contact/'],
'/resources/':['/resources/seo-audit-roadmap/','/resources/measurement-checklist/','/contact/'],
'/resources/seo-audit-roadmap/':['/services/seo/','/portfolio/seo/','/contact/'],
'/resources/paid-media-audit/':['/services/google-ads/','/services/meta-ads/','/services/ga4-analytics/'],
'/resources/measurement-checklist/':['/services/ga4-analytics/','/services/server-side-tracking/','/contact/'],
'/resources/customer-journey-audit/':['/services/conversion-optimization/','/services/ga4-analytics/','/contact/'],
'/category/blog/':['/resources/','/services/seo/','/services/'],
'/markets/':['/services/seo/','/portfolio/#seo-projects','/contact/'],
'/contact/':['/services/','/portfolio/','/about/'],
'/privacy-policy/':['/about/','/contact/','/cookie-policy/'],
'/cookie-policy/':['/privacy-policy/','/contact/','/editorial-policy/'],
'/terms/':['/portfolio/','/services/','/contact/'],
'/editorial-policy/':['/resources/','/portfolio/','/privacy-policy/']
};
const names={'/portfolio/#seo-projects':'SEO project experience','/portfolio/':'Explore the portfolio','/about/':'About Asraf','/services/':'Explore services','/contact/':'Discuss your project','/resources/':'Marketing guides','/services/seo/':'SEO consulting','/services/google-ads/':'Google Ads consulting','/services/meta-ads/':'Meta Ads consulting','/services/paid-social/':'Paid social strategy','/services/ga4-analytics/':'GA4 & analytics','/services/server-side-tracking/':'Server-side tracking','/services/conversion-optimization/':'Conversion optimization','/services/growth-strategy/':'Growth strategy','/portfolio/google-ads/':'Google Ads evidence','/portfolio/meta-ads/':'Meta Ads evidence','/portfolio/seo/':'SEO evidence','/certifications/':'Professional credentials','/resources/seo-audit-roadmap/':'SEO audit roadmap','/resources/paid-media-audit/':'Paid media audit','/resources/measurement-checklist/':'Measurement checklist','/resources/customer-journey-audit/':'Customer journey audit','/industries/restaurants/':'Restaurant marketing','/industries/ecommerce/':'eCommerce marketing','/privacy-policy/':'Privacy policy','/cookie-policy/':'Cookie policy','/editorial-policy/':'Editorial policy'};
const manifests=Array.from({length:4},(_,i)=>JSON.parse(readFileSync('src/story-visuals-'+i+'.json','utf8')));
const gallery={
 'markets-1':['team-gathering','Colleagues gathering outdoors for a team event',1000,472],
 'about-1':['exhibition','Asraf Uddin at a university photography exhibition',1258,1246],
 'certifications-3':['iba-workshop','Asraf and fellow project management participants at IBA',1600,900],
 'industries-edtech-1':['classroom','Asraf Uddin beside a classroom board displaying project plans',1200,1600],
 'resources-3':['speaking','Asraf presenting a workshop with a microphone and projector',1200,1600]
};
export function emitStoryVisuals(out){mkdirSync(out+'/images/stories',{recursive:true});for(const data of manifests)for(const [file,b64] of Object.entries(data))if(!gallery[file.replace(/\.webp$/,'')])writeFileSync(out+'/images/stories/'+file,Buffer.from(b64,'base64'));}
export function narrative(path,body){
 if(path==='/')return body;
 const content=stories[path];if(!content)throw Error('No narrative for '+path);
 const sections=body.match(/<section\b[\s\S]*?<\/section>/g)||[];
 const first=sections.shift()||'';
 const isPolicy=['/privacy-policy/','/cookie-policy/','/terms/','/editorial-policy/'].includes(path);
 const routeParts=path.split('/').filter(Boolean);
 const strip=section=>section.includes('text-only-row');
 let extras=sections;
 if(path.startsWith('/services/')&&routeParts.length===2) extras=extras.filter(s=>!strip(s)&&!s.includes('What you can expect'));
 if(path.startsWith('/industries/')&&routeParts.length===2) extras=extras.filter(s=>!strip(s));
 if(['/services/seo/','/services/google-ads/','/services/meta-ads/','/services/paid-social/'].includes(path)) extras=extras.filter(s=>!s.includes('delivery-compact'));
 if(path==='/services/seo/') extras=extras.map(s=>s.includes('Related services')?s.replace(/<div class="simple-industries">[\s\S]*?<\/div>/,''):s);
 if(path==='/portfolio/') extras=extras.map(s=>s.replace('<p class="proof-note">Reporting periods differ; figures are not combined. Account names are withheld.</p>','').replace('<p>Working with teams has shaped my approach to digital marketing leadership.</p>','').replace('<p>Professional experience collaborating with a digital commerce team.</p>','<p>Digital commerce collaboration.</p>'));
 if(path==='/about/') extras=extras.filter(s=>!strip(s));
 if(path.startsWith('/resources/')&&routeParts.length===2) {
  const source=extras.find(s=>s.includes('source-note'))?.match(/<p class="source-note">[\s\S]*?<\/p>/)?.[0]||'';
  extras=extras.filter(s=>!s.includes('guide-compact'));
  if(source) extras.unshift('<section class="section source-section"><div class="wrap">'+source+'</div></section>');
 }
 if(path==='/category/blog/')extras=extras.map(s=>s.replace(/<article class="resource-card">[\s\S]*?<\/article>/g,a=>a.replace(/<p>[\s\S]*?<\/p>/,'')));
 const hero=isPolicy?first.replace(/<p>[\s\S]*?<\/p>/g,'').replace('</h1>','</h1><p>About this public portfolio preview and its use.</p>'):first;
 const story=content.map(({heading,steps,paragraph},i)=>{
   const href=linkMap[path]?.[i];const label=names[href]||'Explore further';
   const key=escPath(path)+'-'+(i+1);
   const [file,alt,w,h]=gallery[key]||['stories/'+key,heading+': '+steps.join(' → '),560,250];
   const img='/images/'+file+'.webp';
   return `<section class="section narrative-section ${i%2?'narrative-reverse soft':''}"><div class="wrap narrative-row"><div class="narrative-visual"><img class="story-image" src="${img}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${esc(alt)}"></div><div class="narrative-copy"><h2>${esc(heading)}</h2><p>${esc(paragraph)}</p>${href?`<a class="textlink" href="${href}">${esc(label)} <span aria-hidden="true">→</span></a>`:''}</div></div></section>`;
 }).join('');
 return hero+story+extras.join('');
}
