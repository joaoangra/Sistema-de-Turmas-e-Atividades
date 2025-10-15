const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  // Hash passwords
  const hashedPasswordA = await bcrypt.hash('123', 10);
  const hashedPasswordB = await bcrypt.hash('456', 10);
  const hashedPasswordC = await bcrypt.hash('789', 10);

  // Create professors
  const profA = await prisma.professor.upsert({
    where: { email: 'profA@email.com' },
    update: {},
    create: {
      nome: 'Professor A',
      email: 'profA@email.com',
      senha: hashedPasswordA,
    },
  });

  const profB = await prisma.professor.upsert({
    where: { email: 'profB@email.com' },
    update: {},
    create: {
      nome: 'Professor B',
      email: 'profB@email.com',
      senha: hashedPasswordB,
    },
  });

  const profC = await prisma.professor.upsert({
    where: { email: 'profC@email.com' },
    update: {},
    create: {
      nome: 'Professor C',
      email: 'profC@email.com',
      senha: hashedPasswordC,
    },
  });

  // Create turmas
  await prisma.turma.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nome: 'Turma 101',
      professorId: profA.id,
    },
  });

  await prisma.turma.upsert({
    where: { id: 2 },
    update: {},
    create: {
      nome: 'Turma 102',
      professorId: profA.id,
    },
  });

  await prisma.turma.upsert({
    where: { id: 3 },
    update: {},
    create: {
      nome: 'Turma 201',
      professorId: profB.id,
    },
  });

  await prisma.turma.upsert({
    where: { id: 4 },
    update: {},
    create: {
      nome: 'Turma 202',
      professorId: profB.id,
    },
  });

  await prisma.turma.upsert({
    where: { id: 5 },
    update: {},
    create: {
      nome: 'Turma 301',
      professorId: profC.id,
    },
  });

  // Create atividades
  await prisma.atividade.upsert({
    where: { id: 1 },
    update: {},
    create: {
      descricao: 'Atividade 1 - Turma 101',
      turmaId: 1,
    },
  });

  await prisma.atividade.upsert({
    where: { id: 2 },
    update: {},
    create: {
      descricao: 'Atividade 2 - Turma 101',
      turmaId: 1,
    },
  });

  await prisma.atividade.upsert({
    where: { id: 3 },
    update: {},
    create: {
      descricao: 'Atividade 1 - Turma 102',
      turmaId: 2,
    },
  });

  await prisma.atividade.upsert({
    where: { id: 4 },
    update: {},
    create: {
      descricao: 'Atividade 1 - Turma 201',
      turmaId: 3,
    },
  });

  await prisma.atividade.upsert({
    where: { id: 5 },
    update: {},
    create: {
      descricao: 'Atividade 2 - Turma 201',
      turmaId: 3,
    },
  });

  await prisma.atividade.upsert({
    where: { id: 6 },
    update: {},
    create: {
      descricao: 'Atividade 3 - Turma 201',
      turmaId: 3,
    },
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
