export const generateUserData = async () => {
  const {faker} = await import('@faker-js/faker');
  const userData = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    phone: faker.phone.number(),
    SSN: faker.string.numeric(9),
    userName: faker.internet.username(),
    password: faker.internet.password()
  };
  console.log('Generated User Data:', userData);
  return userData;
}