export enum UserType {
  Teacher = "1",
  Student = "2",
  Admin = "3",
}

export const UserTypeLabels: Record<UserType, string> = {
  [UserType.Teacher]: "Teacher",
  [UserType.Student]: "Student",
  [UserType.Admin]: "Admin",
};
