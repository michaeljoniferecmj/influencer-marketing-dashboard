import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with sample pipeline data...');

  const workflows = ['CI Pipeline', 'CD Pipeline', 'PR Quality Check', 'Security Scan'];
  const branches = ['main', 'develop', 'feature/auth', 'fix/api-timeout', 'feature/dashboard'];
  const authors = ['shuakipie87', 'developer1', 'contributor2'];
  const conclusions = ['success', 'success', 'success', 'success', 'failure', 'cancelled'];

  for (let i = 0; i < 50; i++) {
    const workflow = workflows[Math.floor(Math.random() * workflows.length)];
    const branch = branches[Math.floor(Math.random() * branches.length)];
    const author = authors[Math.floor(Math.random() * authors.length)];
    const conclusion = conclusions[Math.floor(Math.random() * conclusions.length)];
    const duration = Math.floor(Math.random() * 300) + 30;
    const daysAgo = Math.floor(Math.random() * 30);
    const startedAt = new Date(Date.now() - daysAgo * 86400000);
    const completedAt = new Date(startedAt.getTime() + duration * 1000);

    const run = await prisma.pipelineRun.create({
      data: {
        githubRunId: 10000 + i,
        workflowName: workflow,
        status: 'completed',
        conclusion,
        branch,
        commitSha: Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        commitMessage: `${conclusion === 'failure' ? 'WIP:' : ''} Update ${workflow.toLowerCase()} pipeline`,
        author,
        avatarUrl: `https://avatars.githubusercontent.com/u/${Math.floor(Math.random() * 100000)}`,
        htmlUrl: `https://github.com/shuakipie87/inventory-flying/actions/runs/${10000 + i}`,
        event: branch === 'main' ? 'push' : 'pull_request',
        prNumber: branch !== 'main' ? Math.floor(Math.random() * 100) + 1 : null,
        startedAt,
        completedAt,
        duration,
        stages: {
          create: [
            {
              githubJobId: 20000 + i * 3,
              name: 'Lint & Format',
              status: 'completed',
              conclusion: 'success',
              startedAt,
              completedAt: new Date(startedAt.getTime() + 15000),
              duration: 15,
            },
            {
              githubJobId: 20000 + i * 3 + 1,
              name: 'Test',
              status: 'completed',
              conclusion: conclusion === 'failure' ? 'failure' : 'success',
              startedAt: new Date(startedAt.getTime() + 16000),
              completedAt: new Date(startedAt.getTime() + 120000),
              duration: 104,
            },
            {
              githubJobId: 20000 + i * 3 + 2,
              name: 'Build',
              status: 'completed',
              conclusion: conclusion === 'failure' ? 'skipped' : 'success',
              startedAt: new Date(startedAt.getTime() + 121000),
              completedAt: new Date(startedAt.getTime() + duration * 1000),
              duration: duration - 121,
            },
          ],
        },
      },
    });

    console.log(`Created run: ${run.workflowName} [${run.conclusion}]`);
  }

  console.log('Seeding complete! Created 50 sample pipeline runs.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
