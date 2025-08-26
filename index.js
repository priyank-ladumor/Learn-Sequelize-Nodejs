const express = require("express");
const bodyParser = require("body-parser");
const db = require("./models");

const app = express();
app.use(bodyParser.json());

(async () => {
  try {
    await db.sequelize.sync({alter: true});
    // force : true will drop the table if it already exists
    // alter : true will update the table, adding missing columns, dropping columns, renaming columns, etc
    // sync() : this will create the table if it doesn't exist
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server started on port ${process.env.PORT || 8000}`);
    });
  } catch (error) {
    console.log('🥶error --->', error);
  }
})();