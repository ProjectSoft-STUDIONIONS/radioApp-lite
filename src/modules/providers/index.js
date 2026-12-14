const providers = [
	require("./amgradio"),
	require("./radiorecord"),
	require("./zaycevfm"),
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
