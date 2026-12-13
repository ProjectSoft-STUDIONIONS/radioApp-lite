//https://www.zaycev.fm/api/v1/recent?channel=rock&limit=1
const aliasRegx = /\/([a-z]+)\d+k?$/i;
const domainRegx = /(zaycev\.fm)/i;
const adapterFor = (url) => {
	const urlUtil = require('url'),
		adapters = {
			'http:': require('http'),
			'https:': require('https'),
		};

	return adapters[urlUtil.parse(url).protocol];
};
const emptyResult = () => ({ title: '', artist: '', image: false });
// Артист - Песня
module.exports = {
	mayUse: url => domainRegx.test(url),
	getName: 'zaycevfm',
	getMetaData: (url, sid) => {
		return new Promise((resolve, reject) => {
			const match = aliasRegx.exec(url);
			if(match.length == 2){
				const link = `https://www.zaycev.fm/api/v1/recent?channel=${match[1]}&limit=1`;
				const adapter = adapterFor(link);
				const req = adapter.get(link, (res) => {
					if (res.statusCode !== 200) {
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
								resolve(emptyResult());
								return;
							}
						}
						// Далее парсим JSON
						let title = "",
							artist = "",
							image = false;
						try {
							let obj = JSON.parse(finalBuffer.toString('utf8'));
							let track = obj[0].track;
							title = track.title.trim();
							artist = track.artist.trim();
							image = track.img_orig.trim();
						} catch(e) { }
						resolve({
							title: title,
							artist: artist,
							image: image
						});
						return;
					});
					res.on('error', e => {
						resolve(emptyResult());
						return;
					});
				});
				req.on('error', () => resolve(emptyResult()))
			} else {
				resolve({
					title: "",
					artist: "",
					image: false
				});
			}
		});
	}
}
