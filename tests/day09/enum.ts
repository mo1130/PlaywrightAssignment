enum Environment{

    local = "LOCAL",
    development = "DEVELOPMENT",
    staging = "STAGING",
    production = "PRODUCTION"
}


function runTest(env: Environment) {

    console.log(`Environment is: ${env} `);
}

runTest(Environment.staging);