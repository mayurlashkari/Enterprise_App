import "reflect-metadata";

import dataSource from "./data-source";
import { UserEntity } from "./entities/user.entity";

/** Idempotent seed: ensures a default admin user exists. */
async function seed() {
  await dataSource.initialize();
  const repo = dataSource.getRepository(UserEntity);

  const email = "admin@company.com";
  const existing = await repo.findOne({ where: { email } });

  if (existing) {
    // eslint-disable-next-line no-console
    console.log(`Seed skipped — ${email} already exists.`);
  } else {
    await repo.save(repo.create({ email, name: "Admin", role: "admin" }));
    // eslint-disable-next-line no-console
    console.log(`Seeded admin user: ${email}`);
  }

  await dataSource.destroy();
}

seed().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Seed failed:", err);
  process.exit(1);
});
