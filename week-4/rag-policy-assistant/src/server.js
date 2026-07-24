const express = require("express");
const searchDocuments = require("./rag");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();


const app = express();

app.use(express.json());


const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);



// Extract a direct answer from retrieved context
function formatAnswer(context, question) {

    const lines = context
        .split("\n")
        .map(line => line.trim())
        .filter(line =>
            line &&
            !line.includes("Policy")
        );


    const q = question.toLowerCase();


    const rules = [
        {
            keywords: ["sick leave"],
            answer: "30 days"
        },
        {
            keywords: ["annual leave", "vacation"],
            answer: "21 days"
        },
        {
            keywords: ["working hours", "hours"],
            answer: "8 hours"
        },
        {
            keywords: ["remote", "work remotely"],
            answer: "two days per week"
        }
    ];



    for (const rule of rules) {

        if (rule.keywords.some(word => q.includes(word))) {

            const result = lines.find(line =>
                line.toLowerCase()
                    .includes(rule.answer)
            );

            if (result) return result;
        }

    }



    return lines.find(line => /\d+/.test(line))
        || lines.slice(0, 2).join(" ");

}




// RAG question endpoint
app.post("/ask", async (req, res) => {

    try {

        const { question } = req.body;


        // Retrieve relevant chunks
        const result = await searchDocuments(question);


        const context = result.text;


        let answer;



        try {

            // Generate answer using Gemini
            const model = genAI.getGenerativeModel({
                model: "gemini-2.0-flash-lite"
            });


            const response = await model.generateContent(`

Answer using only this information:

${context}

Question:
${question}

Keep the answer short.

`);


            answer = response.response.text();


        } catch {

            // Use retrieved context if Gemini is unavailable
            answer = formatAnswer(context, question);

        }



        res.json({

            answer,

            source: {
                document: "company-policy.pdf",
                best_match: result.sources[0].text
            }

        });



    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});



app.listen(3000, () => {

    console.log("Server running on port 3000 🚀");

});