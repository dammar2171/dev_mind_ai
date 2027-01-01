import prisma from '../src/config/db.js';

async function main() {
  const provider = await prisma.aIProvider.upsert({
    where: { name: 'Google Gemini' },
    update: {
      baseUrl: 'https://generativelanguage.googleapis.com',
      apiType: 'GEMINI',
      isActive: true,
    },
    create: {
      name: 'Google Gemini',
      baseUrl: 'https://generativelanguage.googleapis.com',
      apiType: 'GEMINI',
      isActive: true,
    },
  });

  const model = await prisma.aIModel.upsert({
    where: {
      providerId_modelName: {
        providerId: provider.id,
        modelName: 'gemini-3.5-flash-lite',
      },
    },
    update: {
      displayName: 'Gemini 3.5 Flash Lite',
      isActive: true,
      supportsStreaming: true,
      capabilities: { text: true },
    },
    create: {
      providerId: provider.id,
      modelName: 'gemini-3.5-flash-lite',
      displayName: 'Gemini 3.5 Flash Lite',
      isActive: true,
      supportsStreaming: true,
      capabilities: { text: true },
    },
  });

  console.log('Seeded provider:', { id: provider.id, name: provider.name });
  console.log('Seeded model:', { id: model.id, modelName: model.modelName });
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
