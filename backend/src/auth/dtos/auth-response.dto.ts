import { User } from 'src/users/entities/user.entity';

export class AuthResponse {
  accessToken: string;
  user: Omit<User, 'passwordHash'>;
}
