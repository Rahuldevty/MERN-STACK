console.log(process);
console.log(process.env);
const appenv = process.env.APP_ENV || "development";
console.log(appenv);
console.log(process.env.NODE_ENV);
//if (process.env.NODE_ENV !== "production") {
//console.log("This script should run only in production");
//process.exit();
//}
console.log(process.cwd());
