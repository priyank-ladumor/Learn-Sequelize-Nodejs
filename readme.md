# for sequelize folder init
npm i -g sequelize-cli
npx sequelize-cli init


# migration
# for creating migration file
npx sequelize-cli migration:generate --name migration-name
<!-- ex: npx sequelize-cli migration:generate --name create-users -->

# for all migrated file to create db table
npx sequelize-cli db:migrate

# for single migrated file to create db table
npx sequelize-cli db:migrate --to 20250826174127-create-users.js

# for removing last migration
npx sequelize-cli db:migrate:undo

# for removing all migration
npx sequelize-cli db:migrate:undo:all

# Undo specific migration by name
npx sequelize-cli db:migrate:undo --name 20250826174127-create-users.js


# models with migrations
# Create model with migration file
npx sequelize-cli model:generate --name Product --attributes name:string,price:decimal,description:text,isActive:boolean