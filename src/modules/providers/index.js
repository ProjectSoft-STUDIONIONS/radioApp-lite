const providers = [
	require("./zaycevfm"),
	require("./radiorecord"),
];

module.exports = {
	selectProvider: (url) => {
		for(let provider of providers) {
			if(provider.mayUse(url)) {
				return provider;
			}
		}
		return require("./icyparser");
	}
}
