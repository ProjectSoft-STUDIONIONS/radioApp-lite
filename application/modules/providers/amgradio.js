/**!
 * Module amgradio.js for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
const path=require("path"),aliasRegx=/\/([^\/?#]+)$/,domainRegx=/(amgradio\.ru)/i,adapterFor=t=>{const e=require("url");return{"http:":require("http"),"https:":require("https")}[e.parse(t).protocol]},emptyResult=()=>({title:" ",artist:" ",image:!1});module.exports={mayUse:t=>domainRegx.test(t),getName:"amgradio",getMetaData:(t,e)=>new Promise((e,r)=>{const a=aliasRegx.exec(t);if(2==a.length){const t=`https://info.volna.top/tag/${path.parse(a[1]).name}.json?hash=${(new Date).getTime()}`;adapterFor(t).get(t,t=>{if(200!==t.statusCode)return void e(emptyResult());const r=(t.headers["content-encoding"]||"").toLowerCase().includes("gzip"),a=[];t.on("data",t=>a.push(t)),t.on("end",()=>{const t=Buffer.concat(a);var o=t;if(r)try{o=require("zlib").gunzipSync(t)}catch(t){return void e(emptyResult())}try{let{title:t,artist:r,cover_url:a}=JSON.parse(o.toString("utf8"));return void e({title:t,artist:r,image:a})}catch(t){return void e(emptyResult())}}),t.on("error",t=>{e(emptyResult())})}).on("error",()=>e(emptyResult()))}else e(emptyResult())})};