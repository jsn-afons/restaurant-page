const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')

module.exports = {
    entry: './src/index.js', // Entry: where webpacks begins and tracks all your js files
    mode: 'development', // mode
    devtool: 'inline-source-map',
    output: { //How webpack should output your code  needs _filename and _path of the file
        filename: 'main.[contenthash].js',
        path: path.resolve(__dirname, 'dist'),
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html',
        }),
        new CleanWebpackPlugin(),
    ],
    module: {
        rules: [
            {
                test: /\.css$/, //Finds any .css files
                use: ['style-loader','css-loader'],//Uses the loader it starts from right to left so css-loader goes first

            },
            {
                test: /\.js$/,
                exclude: /node_modules/,

                use: {
                  loader: 'babel-loader',
                  options: { presets: ['@babel/preset-env']}
                }
              }
        ]
    },
    devServer: {
        static: './dist',   // folder to serve files from
        port: 3000,         // http://localhost:3000
        open: true,         // auto-opens browser on start
        hot: true,          // enables Hot Module Replacement
      }
}