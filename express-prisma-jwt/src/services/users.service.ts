import { UserRepository } from "../repositories/user.repository";
import { serializeUser } from "../utils/serializers";

export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async listUsers() {
    const users = await this.userRepository.listAll();
    return users.map(serializeUser);
  }

  async getUserById(id: string) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error("User not found.");
    }

    return serializeUser(user);
  }
}
