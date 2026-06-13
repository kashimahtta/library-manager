import MODEL from "../utils/allModels.js";

// ➕ Add User
export const addUser = async (req, res) => {
  const { name, batch } = req.body;

  if (!name || !batch) return res.status(404).send("❌ data required.");

  try {
    const user = await MODEL.USERS.create({ name, batch });

    if (!user) {
      return res.status(404).send("❌ Error creating user");
    }

    res.status(200).json({
      message: "user added successfully",
      user,
    });
  } catch (err) {
    res.status(500).send("❌ Error adding user");
  }
};

// 👥 Get All Users
export const getUser = async (req, res) => {
  try {
    const users = await MODEL.USERS.findAll();

    if (!users || users.length === 0) {
      return res.status(404).send("❌ no users found");
    }

    res.status(200).json({
      message: "users fetched successfully",
      users,
    });
  } catch (err) {
    res.status(500).send("❌ Error fetching users");
  }
};

// 🔍 Get User By ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.query;

    const user = await MODEL.USERS.findOne({
      where: { id },
    });

    if (!user) {
      return res.status(404).send("❌ user not found");
    }

    res.status(200).json({
      message: "user fetched successfully",
      user,
    });
  } catch (err) {
    res.status(500).send("❌ Error fetching user");
  }
};

// ✏️ Update User
export const updateUser = async (req, res) => {
  const { name, batch } = req.body;
  const { id } = req.query;

  try {
    const user = await MODEL.USERS.findOne({ where: { id } });

    if (!user) {
      return res.status(404).send("❌ user not found");
    }

    user.name = name ?? user.name;
    user.batch = batch ?? user.batch;
    await user.save();

    res.status(200).json({
      message: "user updated successfully",
    });
  } catch (err) {
    res.status(500).send("❌ Error updating user");
  }
};

// ❌ Delete User
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.query;

    const user = await MODEL.USERS.findOne({ where: { id } });

    if (!user) {
      return res.status(404).send("❌ user not found");
    }

    await user.destroy();

    res.status(200).json({
      message: "user deleted successfully",
    });
  } catch (err) {
    res.status(500).send("❌ Error deleting user");
  }
};
