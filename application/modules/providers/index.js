/**!
 * Module index.js for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
const providers=[require("./amgradio"),require("./radiorecord"),require("./zaycevfm")];module.exports={selectProvider:r=>{for(let e of providers)if(e.mayUse(r))return e;return require("./icyparser")}};