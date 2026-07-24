const fs = require("fs");
const { PDFParse } = require("pdf-parse");

const chunkText = require("./chunker");
const createEmbedding = require("./embeddings");
const saveVectors = require("./vectorDB");


// Process PDF and store document vectors
async function loadPDF() {

    const file = "./documents/company-policy.pdf";

    const parser = new PDFParse({
        data: fs.readFileSync(file)
    });


    const { text, total } = await parser.getText();

    console.log("PDF loaded successfully ✅");
    console.log("Pages:", total);



    const chunks = chunkText(text, 300);

    console.log("Creating embeddings...");


    const embeddings = await Promise.all(
        chunks.map(async chunk => ({
            text: chunk,
            embedding: await createEmbedding(chunk)
        }))
    );


    console.log("Embeddings created successfully ✅");


    await saveVectors(embeddings);


    console.log("Vectors stored successfully ✅");
    console.log("Chunks:", chunks.length);

}


loadPDF();