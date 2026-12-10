const config = require('dotenv').config().parsed,
	toBoolean = (bool) => ['true', '1', 'yes', 'y'].includes(String(bool).toLowerCase().trim()),
	getDate = () => {
		const dateObj = new Date(),
			year = String(dateObj.getFullYear()),
			month = String(dateObj.getMonth() + 1).padStart(2, '0'),
			date = String(dateObj.getDate()).padStart(2, '0');
		return `${year + month + date}`;
	},
	uniqid = () => toBoolean(config.NWJS_TARGET) ? URL.createObjectURL(new Blob([])).slice(-36).replace(/-/g, '') : getDate();

module.exports = {
	uniqid: uniqid
};
