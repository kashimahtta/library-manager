import MODEL from "./allModels.js";

const modelrelations = () => {
  MODEL.LIBRARY.hasMany(MODEL.BOOKS);
  MODEL.BOOKS.belongsTo(MODEL.LIBRARY);

  MODEL.USER.hasOne(MODEL.BOOKS);
  MODEL.BOOKS.belongsTo(MODEL.USER);

  MODEL.LIBRARY.hasMany(MODEL.USER);
  MODEL.USER.belongsTo(MODEL.LIBRARY);
};

export default modelrelations;
