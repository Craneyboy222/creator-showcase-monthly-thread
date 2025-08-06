export async function seedOrders(prisma) {
  await prisma.post.createMany({
    data: [
      { userId: 1, threadId: 1, title: 'New Product X', description: 'Details about product X' },
      { userId: 2, threadId: 2, title: 'Awesome Service Y', description: 'Details about service Y' }
    ]
  });
}