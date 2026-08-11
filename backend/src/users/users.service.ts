import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './users.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findOrCreateGuestUser(): Promise<UserDocument> {
    let guest = await this.userModel.findOne({ email: 'guest@ablespace.io' });
    if (!guest) {
      guest = await this.userModel.create({
        name: 'Dexter',
        email: 'guest@ablespace.io',
        username: 'dexter_guest',
        title: 'Product Designer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        isGuest: true,
        theme: 'light',
        colorMode: 'blue',
      });
    }
    return guest;
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async updateProfile(id: string, updateData: Partial<User>): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }
}
