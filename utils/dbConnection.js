import { Sequelize } from "sequelize";

const sequelize = new Sequelize("demo", "root", "kashi_mahtta123*", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

export default sequelize;
