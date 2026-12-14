/**!
 * Module icyparser.js for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
const icy=require("icy"),emptyResult=()=>({title:" ",artist:" ",image:!1}),parseTrack=t=>{if(!t||"string"!=typeof t)return emptyResult();const e=t.indexOf(" - ");if(-1===e)return{title:t.trim(),artist:" ",image:!1};try{const r=t.slice(0,e).trim();return{title:t.slice(e+3).trim(),artist:r,image:!1}}catch(t){return emptyResult()}};module.exports={mayUse:t=>!0,getName:"icyparser",getMetaData:t=>new Promise((e,r)=>{let i=" ";icy.get(t,t=>{t.on("metadata",t=>{try{const r=icy.parse(t);return i=String(r.StreamTitle).trim(),void e(parseTrack(i))}catch(t){return void e(emptyResult())}}).on("error",t=>{e(emptyResult())})})})};