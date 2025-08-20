import UserService from "../services/UserService.js";

export const getUsers = async (req, res) => {
  try {
    const users = await UserService.findAll();
    res.json({ success: true, data: users });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: "Error interno" });
  }
};
