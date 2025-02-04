export default () => ({
    API_PORT: parseInt(process.env.API_PORT!, 10) || 3000,
    ETH_NODE_URL: process.env.ETH_NODE_URL,
    DB_CONNECTION_URL: process.env.DB_CONNECTION_URL || "postgres://myuser:mypassword@localhost:5432/mydatabase",
    JWT_SECRET: process.env.JWT_SECRET || "CHANGE-ME",
    SEEDING_ENABLED: process.env.SEEDING_ENABLED === "false" ? false : true,
    SALT: Number(process.env.SALT) || 11,
    NODE_ENV: process.env.NODE_ENV || "production",
});