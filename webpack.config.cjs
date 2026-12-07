const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const RemoveEmptyScriptsPlugin = require( 'webpack-remove-empty-scripts' );
const path = require( 'path' );

module.exports = {
	...defaultConfig,
	// CI sets SENTRY_SOURCEMAPS to upload maps to Sentry. hidden-source-map writes
	// .map files without changing the built JS, so it matches the committed build/.
	devtool: process.env.SENTRY_SOURCEMAPS ? 'hidden-source-map' : defaultConfig.devtool,
	entry: () => ( {
		...( typeof defaultConfig.entry === 'function' ? defaultConfig.entry() : defaultConfig.entry ),
		'js/faq-accordion': path.resolve( process.cwd(), 'src/js', 'faq-accordion.js' ),
		'js/faq-fields': path.resolve( process.cwd(), 'src/js', 'faq-fields.js' ),
		'css/faq-accordion': path.resolve( process.cwd(), 'src/css', 'faq-accordion.scss' ),
	} ),
	output: {
		...defaultConfig.output,
		path: path.resolve( process.cwd(), 'build' ),
		filename: '[name].js',
		clean: true,
	},
	plugins: [
		...defaultConfig.plugins,
		new RemoveEmptyScriptsPlugin( {
			stage: RemoveEmptyScriptsPlugin.STAGE_AFTER_PROCESS_PLUGINS,
		} ),
	],
};
