require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");


const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);


// Convert text into vector embeddings
async function createEmbedding(text) {

    const model = genAI.getGenerativeModel({
        model: "gemini-embedding-001"
    });


    const { embedding } = await model.embedContent(text);

    return embedding.values;

}

module.exports = createEmbedding;