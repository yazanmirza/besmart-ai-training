// Split text into smaller chunks
function chunkText(text, chunkSize = 500) {

    const paragraphs = text
        .split("\n")
        .map(p => p.trim())
        .filter(Boolean);


    const chunks = [];
    let chunk = "";


    for (const paragraph of paragraphs) {

        if ((chunk + paragraph).length <= chunkSize) {

            chunk += paragraph + "\n";

        } else {

            chunks.push(chunk.trim());
            chunk = paragraph + "\n";

        }
    }


    if (chunk.trim()) {
        chunks.push(chunk.trim());
    }


    return chunks;
}


module.exports = chunkText;