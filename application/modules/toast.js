/**!
 * Module toast.js for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
const{execFile:execFile}=require("child_process"),path=require("path"),toastNotify=t=>new Promise(async(a,e)=>{if(!t||!t.station&&!t.track)return void e("Toast skipped: station and/or track is missing");const i=path.join(path.dirname(process.execPath),"toast.exe"),s=[];t.station&&s.push("-t",t.station),t.track&&s.push("-d",t.track),t.iconPath&&s.push("-i",t.iconPath),t.imagePath&&s.push("-p",t.imagePath),t.appName&&s.push("-a",t.appName),execFile(i,s,(t,i,s)=>{t?e(`Toast notification failed: ${err.message}`):s?e(`stderr: ${s}`):a()})});module.exports={toastNotify:toastNotify};
