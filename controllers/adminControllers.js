import MODEL from "../utils/allModels.js";

export const addAdmin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) return res.status(404).send("❌ data required.");

  try {
    const admin = await MODEL.ADMIN.create({ username, password });

    if (!admin) {
      res.status(404).send("❌ Error creating admin");
    }

    res.status(200).json({ message: "admin added successfully", admin });
  } catch (err) {
    res.status(500).send("❌ Error adding book");
  }
};

export const getAdmin = async (req, res) => {
  try {
    const admin = await MODEL.ADMIN.findAll();

    if (!admin) {
      res.status(404).send("❌ no admin found");
    }

    res.status(200).json({ message: "admin fetch successfully", admin });
  } catch (err) {
    res.status(500).send("❌ Error fetching admin");
  }
};

export const getAdminById = async (req, res) => {
  try {
    const admin = await MODEL.ADMIN.findOne({
      where: { id: req.query.id },
    });

    if (!admin) {
      res.status(404).send("❌ Error creating admin");
    }

    res.status(200).json({ message: "admin fetch successfully", admin });
  } catch (err) {
    res.status(500).send("❌ Error fetching admin");
  }
};

export const updateAdmin = async (req, res) => {
  const { username, password } = req.body;
  const { id } = req.query;

  try {
    const admin = await MODEL.ADMIN.findOne({ where: { id } });

    if (!admin) {
      res.status(404).send("❌ Error finding adin");
    }

    admin.username = username ?? admin.username;

    admin.password = password ?? admin.password;
    await admin.save();
    res.status(200).json({ message: "admin updated successfully" });
  } catch (err) {
    res.status(500).send("❌ Error updating admin");
  }
};

export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.query;
    const admin = await MODEL.ADMIN.findOne({ where: { id } });

    if (!admin) {
      res.status(404).send("❌ Error finding admin");
    }
    await admin.destroy();
    res.status(200).json({ message: "admin deleted successfully" });
  } catch (err) {
    res.status(500).send("❌ Error deleting admin");
  }
};
