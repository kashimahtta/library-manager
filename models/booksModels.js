import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const booksModel = sequelize.define("books", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
});

export default booksModel;
