import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const libraryModel = sequelize.define("library", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default libraryModel;
