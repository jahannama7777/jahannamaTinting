const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const settings = await prisma.siteSettings.findMany();
  console.log("SiteSettings count:", settings.length);
  console.log(settings);

  const gallery = await prisma.gallery.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" }
  });

  console.log("Active Gallery count:", gallery.length);
  console.log(gallery);
}

main()
  .catch((error) => {
    console.error("Database error:");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
