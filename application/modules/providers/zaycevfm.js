/**!
 * Module zaycevfm.js for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
const aliasRegx=/\/([a-z]+)\d+k?$/i,domainRegx=/(zaycev\.fm)/i,adapterFor=t=>{const e=require("url");return{"http:":require("http"),"https:":require("https")}[e.parse(t).protocol]},emptyResult=()=>({title:" ",artist:" ",image:!1});module.exports={mayUse:t=>domainRegx.test(t),getName:"zaycevfm",getMetaData:(t,e)=>new Promise((e,r)=>{const i=aliasRegx.exec(t);if(2==i.length){const t=`https://www.zaycev.fm/api/v1/recent?channel=${i[1]}&limit=1`;adapterFor(t).get(t,t=>{if(200!==t.statusCode)return void e(emptyResult());const r=(t.headers["content-encoding"]||"").toLowerCase().includes("gzip"),i=[];t.on("data",t=>i.push(t)),t.on("end",()=>{const t=Buffer.concat(i);var a=t;if(r)try{a=require("zlib").gunzipSync(t)}catch(t){return void e(emptyResult())}let s=" ",o=" ",n=!1;try{let t=JSON.parse(a.toString("utf8"))[0].track;s=t.title.trim(),o=t.artist.trim(),n=t.img_orig.trim()}catch(t){return void e(emptyResult())}e({title:s,artist:o,image:n})}),t.on("error",t=>{e(emptyResult())})}).on("error",()=>e(emptyResult()))}else e(emptyResult())})};