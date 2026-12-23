const { PrismaClient } = require('@prisma/client');

// One client shared by all the routes
const prisma = new PrismaClient();

module.exports = prisma;
