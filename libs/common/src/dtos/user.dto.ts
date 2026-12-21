import { ROLES, Role } from '@app/common/models';

export interface UserDto {
  _id: string;
  email: string;
  password: string;
  roles?: Role[];
}
