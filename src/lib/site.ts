/** True on the test copy (APP_NAME=smartfees-test in its .env). The live site uses APP_NAME=smartfees. */
export const isTestSite = () => process.env.APP_NAME === 'smartfees-test'
