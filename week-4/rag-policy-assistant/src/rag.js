const lancedb = require("@lancedb/lancedb");
const createEmbedding = require("./embeddings");


const dbPath = "./vector-data";


// Search for relevant document chunks
async function searchDocuments(query) {

    const db = await lancedb.connect(dbPath);


    const table = await db.openTable(
        "policy_vectors"
    );


    // Convert user question into embedding vector
    const queryVector = await createEmbedding(query);


    // Find the most similar chunks
    const results = await table
        .search(queryVector)
        .limit(3)
        .toArray();



    return {

        // Combine retrieved chunks as context
        text: results
            .map(result => result.text)
            .join("\n"),


        // Return sources for reference
        sources: results.map(result => ({
            score: result._distance,
            text: result.text
        }))

    };

}


module.exports = searchDocuments;