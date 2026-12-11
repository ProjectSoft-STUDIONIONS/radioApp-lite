/**!
 * Module icyparser.js for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
const icy=require("icy"),parseTrack=t=>{if(!t||"string"!=typeof t)return{title:"",artist:"",image:!1};const e=t.indexOf(" - ");if(-1===e)return{title:t.trim(),artist:"",image:!1};const i=t.slice(0,e).trim();return{title:t.slice(e+3).trim(),artist:i,image:!1}};module.exports={mayUse:t=>!0,getName:"icyparser",getMetaData:t=>new Promise((e,i)=>{icy.get(t,t=>{t.on("metadata",t=>{const i=icy.parse(t),r=String(i.StreamTitle).trim();e(parseTrack(r))}).on("error",t=>{e({title:"",artist:"",image:!1})})})})};