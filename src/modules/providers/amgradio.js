// https://info.volna.top/tag/ruwave.json?hash=29349694392346926
// 
const path = require('path');
const aliasRegx = /\/([^\/?#]+)$/;
const domainRegx = /(amgradio\.ru)/i;
const adapterFor = (url) => {
	const urlUtil = require('url'),
		adapters = {
			'http:': require('http'),
			'https:': require('https'),
		};

	return adapters[urlUtil.parse(url).protocol];
};
const emptyResult = () => ({ title: ' ', artist: ' ', image: false });
// Артист - Песня
module.exports = {
	mayUse: url => domainRegx.test(url),
	getName: 'amgradio',
	getMetaData: (url, sid) => {
		return new Promise((resolve, reject) => {
			// reject в скрипте нет.
			// На ошибки всегда отдаём resolve с пустым результатом -> emptyResult()
			const match = aliasRegx.exec(url);
			if(match.length == 2){
				const fname = path.parse(match[1]).name;
				const link = `https://info.volna.top/tag/${fname}.json?hash=${new Date().getTime()}`;
				const adapter = adapterFor(link);
				const req = adapter.get(link, (res) => {
					if (res.statusCode !== 200) {
						// Ошибка
						resolve(emptyResult());
						return;
					}
					const contentEncoding = (res.headers['content-encoding'] || '').toLowerCase();
					const isGzip = contentEncoding.includes('gzip');
					const chunks = [];
					res.on('data', chunk => chunks.push(chunk));
					res.on('end', () => {
						const buffer = Buffer.concat(chunks);
						var finalBuffer = buffer;
						if (isGzip) {
							try {
								const zlib = require('zlib');
								finalBuffer = zlib.gunzipSync(buffer);
							} catch (e) {
								// Ошибка
								resolve(emptyResult());
								return;
							}
						}
						// Далее парсим JSON
						try {
							let {
								title: title,
								artist: artist,
								cover_url: image
							} = JSON.parse(
								finalBuffer.toString('utf8')
							);
							// Удачный результат
							resolve({
								title: title,
								artist: artist,
								image: image
							});
							return;
						} catch(e) {
							// Ошибка
							resolve(emptyResult());
							return;
						}
						return;
					});
					res.on('error', e => {
						// Ошибка
						resolve(emptyResult());
						return;
					});
				});
				req.on('error', () => resolve(emptyResult()))
			} else {
				// Ошибка
				resolve(emptyResult());
			}
		});
	}
}
