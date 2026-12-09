const { execFile } = require('child_process');
const path = require('path');

const toastNotify = (data) => {
	return new Promise(async (resolve, reject) => {
		// Проверка: если нет объекта или нет хотя бы станции/трека — не делаем ничего
		if (!data || (!data.station && !data.track)) {
			reject('Toast skipped: station and/or track is missing');
			return;
		}

		const exePath = path.join(path.dirname(process.execPath), 'toast.exe');
		const args = [];

		// Собираем аргументы только если поля есть — так не будет ошибок из‑за пустых значений
		if (data.station){
			args.push('-t', data.station);
		}
		if (data.track){
			args.push('-d', data.track);
		}
		if (data.iconPath){
			args.push('-i', data.iconPath);
		}
		if (data.imagePath){
			args.push('-p', data.imagePath);
		}
		if(data.appName) {
			args.push('-a', data.appName);
		}
		execFile(exePath, args, (error, stdout, stderr) => {
			if (error) {
				reject(`Toast notification failed: ${err.message}`);
				return;
			}
			if (stderr) {
				reject(`stderr: ${stderr}`);
				return;
			}
			resolve();
			return;
		});
	});
}

module.exports = {
	toastNotify: toastNotify,
};
