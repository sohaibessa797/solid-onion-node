import User from "../entities/User";
class UserService {
  validate(user: User): void {
    if (!user.name) throw new Error("Name is required");
    if (!user.email.includes("@")) throw new Error("Invalid email");
  }
}
export default UserService;
