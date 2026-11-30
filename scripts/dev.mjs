import { spawn } from "node:child_process";
const portIndex=process.argv.indexOf("--port");
const port=portIndex>-1?process.argv[portIndex+1]:(process.env.PORT||"3000");
const hostIndex=process.argv.indexOf("--host");
const host=hostIndex>-1?process.argv[hostIndex+1]:"127.0.0.1";
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","dev","-H",host,"-p",port],{stdio:"inherit"});
process.on("SIGTERM",()=>child.kill("SIGTERM"));
child.on("exit",code=>process.exit(code??0));
