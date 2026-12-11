const fs = require("fs");
const path = require("path");
const { minify } = require("terser");
const colors = require("ansi-colors");
const { log, logError, breakLn } = require("./log.js");

const getPath = (...args) => path.join(...args).replace(/[\\]+/g, "/");

// Рекурсивный обход: собираем все .js с сохранением относительных путей
const collectFiles = (srcDir, outDir, files = []) => {
	for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
		const src = path.join(srcDir, entry.name);
		const dest = getPath(outDir, entry.name);

		if (entry.isDirectory()) {
			collectFiles(src, dest, files);
		} else if (entry.isFile() && entry.name.endsWith(".js")) {
			files.push({ src, dest });
		}
	}

	return files;
};

const start = async (options) => {
	options = Object.assign(
		{
			sdk: false,
			src: "",
			dest: "",
			maxLength: 9
		},
		options
	);

	log(colors.yellowBright("Минимизация modules"), true);
	breakLn();

	const srcDir = options.src;
	const outDir = options.dest;

	if (!fs.existsSync(srcDir)) {
		throw new Error(`Исходная директория не найдена: ${srcDir}`);
	}

	const items = collectFiles(srcDir, outDir);

	for (const item of items) {
		try {
			log(
				colors.yellowBright("Минимизация".padStart(options.maxLength)) +
					": " +
					colors.cyanBright(item.src) +
					' -> ' +
					colors.cyanBright(item.dest)
			);

			const srcCode = fs.readFileSync(item.src, "utf8");
			const result = await minify(srcCode, {
				compress: true,
				mangle: true,
				sourceMap: false,
				output: { comments: false },
				warnings: true,
			});

			const writeCode = options.sdk ? srcCode : result.code;

			// Подпапка может не существовать — создаём всю иерархию
			fs.mkdirSync(path.dirname(item.dest), { recursive: true });

			fs.writeFileSync(
				item.dest,
				`/**!
 * Module ${path.basename(item.dest)} for "Your Radio"
 *
 * @author	ProjectSoft <projectsoft2009@yandex.ru>
 * @license GPL-3.0
 */
` + writeCode,
				"utf8"
			);
		} catch (e) {
			const report = {
				file: item.src.replace(/\\/g, "/"),
				message: e.message,
				line: e.line,
				col: e.col,
				pos: e.pos,
			};
			throw report;
		}
	}

	breakLn();
	log(colors.yellowBright("Минимизация modules завершена"), true);
	breakLn();
};

module.exports = start;
