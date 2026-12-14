const icy = require('icy');
const emptyResult = () => ({ title: ' ', artist: ' ', image: false });
const parseTrack = (str) => {
	const separator = ' - '; // именно с пробелами, чтобы не сработать на тире в названии
	if (!str || typeof str !== 'string') {
		// Ошибка
		return emptyResult();
	}
	const index = str.indexOf(separator);
	if (index === -1) {
		// разделителя нет: считаем всю строку названием, артиста пустым
		// На половину удачный результат
		return {
			title: str.trim(),
			artist: ' ',
			// image в icy всегда пустой.
			image: false
		};
	}
	try {
		const artist = str.slice(0, index).trim();
		const title = str.slice(index + separator.length).trim();
		// Удачный результат
		return {
			title: title,
			artist: artist,
			// image в icy всегда пустой.
			image: false
		};
	} catch (e) {
		// Ошибка
		return emptyResult();
	}
}

module.exports = {
	mayUse: url => true,
	getName: 'icyparser',
	getMetaData: url => {
		return new Promise((resolve, reject) => {
			// reject в скрипте нет.
			// На ошибки всегда отдаём resolve с пустым результатом -> emptyResult()
			let title = " ";
			icy.get(url, (res) => {
				res.on('metadata', (metadata) => {
					try {
						const parsed = icy.parse(metadata);
						title = String(parsed.StreamTitle).trim();
						// Удачный результат
						resolve(parseTrack(title));
						return;
					} catch (e) {
						// Ошибка
						resolve(emptyResult());
						return;
					}
				}).on('error', e => {
					// Ошибка
					resolve(emptyResult());
					return;
				})
			});
		});
	}
}
