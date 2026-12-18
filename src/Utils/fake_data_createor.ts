import { faker } from '@faker-js/faker'

export interface LoginTestData {
  username: string;
  email: string;
  password: string;
}

export function login_data_generator(): LoginTestData {
  const username = faker.internet.username();
  return {
    username,
    email: `${username.toLowerCase()}@example.invalid`,
    password: faker.internet.password({ length: 16 }),
  };
}

export function register_data_generator(){
   const firstName:string=faker.person.firstName()
   const lname:string=faker.person.lastName()
   const email:string =faker.internet.email()
   const password:string=faker.internet.password({length:10})
   return {
    firstName,
    lname,
    email,
    password
   }
}