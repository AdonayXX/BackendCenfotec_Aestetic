import DbService from "../config/DbService.js";
import UserModel from "../models/UserModel.js";

class UserService {
  static async findAll() {
    const db   = DbService.getInstance();
    const rows = await db.query("SELECT id, name, email FROM users");
    return rows.map(r => new UserModel(r));
  }
}
export default UserService;
