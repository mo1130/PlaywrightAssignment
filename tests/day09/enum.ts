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

/**
 * An enum is like a menu of allowed choices. Here, Environment lists the environments your tests can use: local, development, staging, or production.

*The function says env: Environment, which means it only accepts one of those choices:

*This helps avoid typos. Without the enum, you might pass "stagng" by mistake, and your program might not catch it as easily.

*In your example, Environment.staging has the value "STAGING", so the function prints: 

* Environment is: STAGING

**/