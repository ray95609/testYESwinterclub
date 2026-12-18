const path=require('node:path'),fs=require('node:fs')
const here=path.resolve(__dirname,'../node_modules')
const bundled=path.join(require('node:os').homedir(),'.cache','codex-runtimes','codex-primary-runtime','dependencies','node','node_modules')
module.exports=(fs.existsSync(here)?here:bundled)+path.sep
