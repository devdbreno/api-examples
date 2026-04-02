import { UserRepository } from "../repositories/user.repository";
import { comparePassword, hashPassword } from "../utils/password";
import { signToken } from "../utils/jwt";
import { serializeUser } from "../utils/serializers";

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type LoginInput = {
  email: string;
  password: string;
};

const sanitize = (value: string): string => value.trim();

export class AuthService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(input: RegisterInput) {
    const name = sanitize(input.name);
    const email = sanitize(input.email).toLowerCase();
    const password = sanitize(input.password);

    if (!name || !email || !password) {
      throw new Error("Name, email and password are required.");
    }

    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new Error("Email is already in use.");
    }

    const user = await this.userRepository.create({
      name,
      email,
      passwordHash: await hashPassword(password)
    });

    return {
      token: signToken({ sub: user.id, email: user.email, name: user.name }),
      user: serializeUser(user),
    };
  }

  async login(input: LoginInput) {
    const email = sanitize(input.email).toLowerCase();
    const password = input.password.trim();

    if (!email || !password) {
      throw new Error("Email and password are required.");
    }

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error("Invalid email or password.");
    }

    const passwordMatches = await comparePassword(password, user.passwordHash);

    if (!passwordMatches) {
      throw new Error("Invalid email or password.");
    }

    return {
      token: signToken({ sub: user.id, email: user.email, name: user.name }),
      user: serializeUser(user),
    };
  }
}
