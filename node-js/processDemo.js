//Argv
console.log(process.argv);

//Process.env
console.log(process.env);

//process-id
console.log(process.pid);

// current working directory
console.log(process.cwd());

//title
console.log(process.title);

//memoryUsage()
console.log(process.memoryUsage());

//update()
console.log(process.uptime());

process.on('exit', (code) => {
    console.log(`About to exit with :${code}`);
});

//exit
process.exit(0);