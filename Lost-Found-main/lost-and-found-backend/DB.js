// db.js
const oracledb = require('oracledb');

oracledb.initOracleClient({ libDir: 'C:\\oracle\\instantclient_23_9' });

async function initialize() {
  try {
    const connection = await oracledb.getConnection({
      user: 'lostfound_user',              // change if your username differs
      password: '123',   // <-- replace this
      connectString: 'localhost:1521/XE'  // <-- match your Oracle DB name (check in SQL*Plus)
    });

    console.log('Oracle DB connected successfully');
    return connection;
  } catch (err) {
    console.error('Oracle connection failed:', err);
    throw err;
  }
}


module.exports = { initialize };
