// setup-backend.js (CommonJS version)
const fs = require("fs");
const path = require("path");

// Use current folder as base
const baseDir = process.cwd();

const structure = {
  "package.json": "",
  "server.js": "",
  ".env": "",
  config: { "db.js": "" },
  controllers: {
    "authController.js": "",
    "userController.js": "",
    "rewardController.js": "",
    "transactionController.js": "",
  },
  models: { "User.js": "", "Reward.js": "", "Transaction.js": "" },
  routes: {
    "authRoutes.js": "",
    "userRoutes.js": "",
    "rewardRoutes.js": "",
    "transactionRoutes.js": "",
  },
  middleware: { "authMiddleware.js": "", "errorMiddleware.js": "" },
};

// Recursive function to create folder structure
function createStructure(base, obj) {
  for (const key in obj) {
    const fullPath = path.join(base, key);
    if (typeof obj[key] === "string") {
      fs.writeFileSync(fullPath, obj[key]);
      console.log(`Created file: ${fullPath}`);
    } else {
      if (!fs.existsSync(fullPath)) fs.mkdirSync(fullPath, { recursive: true });
      console.log(`Created folder: ${fullPath}`);
      createStructure(fullPath, obj[key]);
    }
  }
}

createStructure(baseDir, structure);
console.log("Backend folder structure created successfully!");
