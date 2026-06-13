import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const adminModel = sequelize.define("admin", {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default adminModel;
