export default () => ({
    API_PORT: parseInt(process.env.API_PORT!, 10) || 3000,
    ETH_NODE_URL: process.env.ETH_NODE_URL,
    DB_CONNECTION_URL: process.env.DB_CONNECTION_URL,
    JWT_SECRET: process.env.JWT_SECRET,
});