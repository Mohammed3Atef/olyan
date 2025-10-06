module.exports = {
    apps: [
        {
            name: "Olyan Stage",
            port: "4233",
            exec_mode: "cluster",
            instances: 1,
            script: "./.output/server/index.mjs",
        },
    ],
};
