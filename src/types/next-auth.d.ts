import 'next-auth';
import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface User {
    userType?: string;
    company?: string;
    department?: string;
    departmentId?: string;
  }

  interface Session {
    user: DefaultSession['user'] & {
      userType?: string;
      company?: string;
      department?: string;
      departmentId?: string;
    };
  }
}
