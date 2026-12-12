
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // 1. Connect to MongoDB Atlas
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("\n====================================");
        console.log("MONGODB CONNECTED SUCCESSFULLY");
        console.log("====================================");

        // 2. Check authenticated user and permissions
        try {
            const status = await mongoose.connection.db.admin().command({
                connectionStatus: 1,
                showPrivileges: true
            });

            const authInfo = status.authInfo;

            console.log("\nAUTHENTICATED USERS:");
            console.log(
                JSON.stringify(authInfo.authenticatedUsers, null, 2)
            );

            console.log("\nASSIGNED DATABASE ROLES:");
            console.log(
                JSON.stringify(authInfo.authenticatedUserRoles, null, 2)
            );

            // 3. Display TaskFlow database privileges
            const privileges =
                authInfo.authenticatedUserPrivileges || [];

            const taskflowPrivileges = privileges.filter((item) => {
                return item.resource?.db === "taskflow";
            });

            console.log("\nTASKFLOW DATABASE PRIVILEGES:");
            console.log(
                JSON.stringify(taskflowPrivileges, null, 2)
            );

        } catch (diagnosticError) {
            console.error(
                "Permission diagnostic failed:",
                diagnosticError.message
            );
        }

        // 4. Test actual read access to the tasks collection
        console.log("\nTESTING TASKS COLLECTION READ ACCESS...");

        try {
            const result = await mongoose.connection.db
                .collection("tasks")
                .findOne({});

            console.log("TASK COLLECTION READ: SUCCESS");

            if (result) {
                console.log("Existing task found in MongoDB.");
            } else {
                console.log("No tasks found. Collection is accessible and empty.");
            }

        } catch (readError) {
            console.error("TASK COLLECTION READ: FAILED");
            console.error("MongoDB Error:", readError.message);
        }

        console.log("\n====================================\n");

    } catch (error) {
        console.error("\nMONGODB CONNECTION FAILED:");
        console.error(error.message);

        process.exit(1);
    }
};

module.exports = connectDB;
