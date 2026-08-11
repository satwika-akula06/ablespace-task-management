import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async guestLogin() {
    const user = await this.usersService.findOrCreateGuestUser();
    const payload = { sub: user._id.toString(), email: user.email };

    return {
      token: this.jwtService.sign(payload),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        title: user.title,
        avatar: user.avatar,
        isGuest: user.isGuest,
        theme: user.theme,
        colorMode: user.colorMode,
      },
    };
  }
}
