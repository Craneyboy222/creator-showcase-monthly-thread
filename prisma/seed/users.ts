export async function seedUsers(prisma) {
  await prisma.user.createMany({
    data: [
      { username: 'alice', email: 'alice@example.com', passwordHash: 'hashedpassword1' },
      { username: 'bob', email: 'bob@example.com', passwordHash: 'hashedpassword2' }
    ]
  });
}