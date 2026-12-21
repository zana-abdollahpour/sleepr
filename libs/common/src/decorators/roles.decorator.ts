import { SetMetadata } from '@nestjs/common';

import { Role } from '@app/common/models';

export const ALLOWED_ROLES = Symbol('allowed_roles');

export const AllowedRoles = (roles: Role[]) =>
  SetMetadata(ALLOWED_ROLES, roles);
