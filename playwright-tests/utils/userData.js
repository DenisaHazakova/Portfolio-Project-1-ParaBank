export const generateUserData = async () => {
  const {faker} = await import('@faker-js/faker');
  const userData = {
    firstName: faker.name.firstName(),
    lastName: faker.name.lastName(),
    address: faker.internet.address(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.address.zipCode(),
    phone: faker.phone.number(),
    SSN: faker.datatype.uuid(),
    userName: faker.internet.userName(),
    password: faker.internet.password()
  };
  console.log('Generated User Data:', userData);
  return userData;
}