const icy = require('icy');
const parseTrack = (str) => {
	const separator = ' - '; // именно с пробелами, чтобы не сработать на тире в названии
	if (!str || typeof str !== 'string') {
		return { title: '', artist: '', image: false };
	}
	const index = str.indexOf(separator);
	if (index === -1) {
		// разделителя нет: считаем всю строку названием, артиста пустым
		return {
			title: str.trim(),
			artist: '',
			image: false
		};
	}
	const artist = str.slice(0, index).trim();
	const title = str.slice(index + separator.length).trim();
	return {
		title: title,
		artist: artist,
		image: false
	};
}

module.exports = {
	mayUse: url => true,
	getName: 'icyparser',
	getMetaData: url => {
		return new Promise((resolve, reject) => {
			icy.get(url, (res) => {
				res.on('metadata', (metadata) => {
					const parsed = icy.parse(metadata);
					const title = String(parsed.StreamTitle).trim();
					resolve(parseTrack(title));
				}).on('error', e => {
					resolve({
						title: "",
						artist: "",
						image: false
					});
				})
			});
		});
	}
}
