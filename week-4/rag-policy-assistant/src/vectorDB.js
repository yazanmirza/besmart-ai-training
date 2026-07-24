const lancedb = require("@lancedb/lancedb");


const dbPath = "./vector-data";


// Store embeddings in LanceDB
async function saveVectors(data) {

    const db = await lancedb.connect(dbPath);


    try {

        const table = await db.openTable("policy_vectors");

        await table.add(data);


    } catch {

        await db.createTable(
            "policy_vectors",
            data
        );

    }


    console.log("Vectors stored successfully ✅");

}


module.exports = saveVectors;