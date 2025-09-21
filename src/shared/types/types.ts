export interface DepartmentDto {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  description: string;
}

export interface RightDto {
  name: string;
}

export interface RoleDto {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  description: string;
  rights: Array<RightDto>;
}

export interface UserDto {
  id: string;
  createdAt: string;
  updatedAt: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  roleId: string;
  avatarKey: string;
  avatarUrl: string;
  documents: Array<string>;
  additionalInformation: string;
}

export interface DocumentDto {
  url: string;
  key: string;
}
