export async function seedProducts(prisma) {
  await prisma.thread.createMany({
    data: [
      { title: 'Product Launch Discussion' },
      { title: 'Service Feedback' }
    ]
  });
}