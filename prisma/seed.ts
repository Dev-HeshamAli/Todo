import { prisma } from "../lib/prisma";
// import { faker } from "@faker-js/faker";
async function main() {
  // await prisma.todo.createMany({
  //   data: Array.from({ length: 10 }, () => ({
  //     title: faker.lorem.words(3),
  //     body: faker.lorem.words(10),
  //   })),
  // });
  // Create 10 users
  // await prisma.user.createMany({
  //   data: Array.from({ length: 10 }, () => ({
  //     name: faker.internet.username(),
  //     email: faker.internet.email(),
  //   })),
  // });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seeding failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
