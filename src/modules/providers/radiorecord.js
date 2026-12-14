//https://www.radiorecord.ru/api/station/history/?id=
// Стрим Радио RCORD - https://radiorecord.hostingradio.ru/.....
const domainRegx = /(radiorecord\.hostingradio\.ru)/i;
const adapterFor = (url) => {
	const urlUtil = require('url'),
		adapters = {
			'http:': require('http'),
			'https:': require('https'),
		};

	return adapters[urlUtil.parse(url).protocol];
};
const emptyResult = () => ({ title: ' ', artist: ' ', image: false });

const getInt = (num) => {
	const n = Number(num);
	return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
}
// Артист - Песня
module.exports = {
	mayUse: url => domainRegx.test(url),
	getName: 'radiorecord',
	getMetaData: (url, sid) => {
		return new Promise((resolve, reject) => {
			// reject в скрипте нет.
			// На ошибки всегда отдаём resolve с пустым результатом -> emptyResult()
			if(getInt(sid) > 0){
				const link = `https://www.radiorecord.ru/api/station/history/?id=${getInt(sid)}&hash=${Math.floor(Math.random() * 1000000000000)}`;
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
						let titleTemp = " ",
							artistTemp = " ",
							imageTemp = false;
						try {
							let obj = JSON.parse(finalBuffer.toString('utf8'));
							let { song, artist, image600 } = obj.result.history[0];
							// console.log({ song, artist, image600 });
							titleTemp = song.trim();
							artistTemp = artist.trim();
							imageTemp = /^[\\/]/.test(String(image600).trim()) ? false : image600;
						} catch(e) {
							// Ошибка
							resolve(emptyResult());
							return;
						}
						// Удачный результат
						resolve({
							title: titleTemp,
							artist: artistTemp,
							image: imageTemp
						});
						return;
					});
					res.on('error', e => {
						// Ошибка
						resolve(emptyResult());
						return;
					});
				});
				req.on('error', (e) => {
					// Ошибка
					resolve(emptyResult());
					return;
				});
			} else {
				// Ошибка
				resolve(emptyResult());
			}
		});
	}
}
