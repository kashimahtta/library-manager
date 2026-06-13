import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const userModel = sequelize.define("user", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  batch: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default userModel;
