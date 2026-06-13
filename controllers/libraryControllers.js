import MODEL from "../utils/allModels.js";

//  Add Library
export const addLibrary = async (req, res) => {
  const { name, location } = req.body;

  if (!name || !location) return res.status(404).send("❌ data required.");

  try {
    const library = await MODEL.LIBRARY.create({ name, location });

    if (!library) {
      return res.status(404).send("❌ Error creating library");
    }

    res.status(200).json({
      message: "library added successfully",
      library,
    });
  } catch (err) {
    res.status(500).send("❌ Error adding library");
  }
};

// 📚 Get All Libraries
export const getLibrary = async (req, res) => {
  try {
    const libraries = await MODEL.LIBRARY.findAll();

    if (!libraries || libraries.length === 0) {
      return res.status(404).send("❌ no libraries found");
    }

    res.status(200).json({
      message: "libraries fetched successfully",
      libraries,
    });
  } catch (err) {
    res.status(500).send("❌ Error fetching libraries");
  }
};

// 🔍 Get Library By ID
export const getLibraryById = async (req, res) => {
  try {
    const { id } = req.query;

    const library = await MODEL.LIBRARY.findOne({
      where: { id },
    });

    if (!library) {
      return res.status(404).send("❌ library not found");
    }

    res.status(200).json({
      message: "library fetched successfully",
      library,
    });
  } catch (err) {
    res.status(500).send("❌ Error fetching library");
  }
};

// ✏️ Update Library
export const updateLibrary = async (req, res) => {
  const { name, location } = req.body;
  const { id } = req.query;

  try {
    const library = await MODEL.LIBRARY.findOne({ where: { id } });

    if (!library) {
      return res.status(404).send("❌ library not found");
    }

    library.name = name ?? library.name;
    library.location = location ?? library.location;
    await library.save();

    res.status(200).json({
      message: "library updated successfully",
    });
  } catch (err) {
    res.status(500).send("❌ Error updating library");
  }
};

// ❌ Delete Library
export const deleteLibrary = async (req, res) => {
  try {
    const { id } = req.query;

    const library = await MODEL.LIBRARY.findOne({ where: { id } });

    if (!library) {
      return res.status(404).send("❌ library not found");
    }

    await library.destroy();

    res.status(200).json({
      message: "library deleted successfully",
    });
  } catch (err) {
    res.status(500).send("❌ Error deleting library");
  }
};
