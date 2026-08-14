const https = require('https');

function getGFGUrl(query) {
    return new Promise((resolve, reject) => {
        const url = `https://html.duckduckgo.com/html/?q=site:geeksforgeeks.org+${encodeURIComponent(query)}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const match = data.match(/href="[^"]*(geeksforgeeks\.org\/[^/"]+\/)/);
                if (match) {
                    // Extract the actual URL from the duckduckgo redirect or HTML
                    resolve(`https://www.${match[1]}`);
                } else {
                    resolve(null);
                }
            });
        }).on('error', reject);
    });
}

async function run() {
    const queries = [
        "Microservices vs Monolithic Architecture",
        "Load Balancing system design",
        "Consistent Hashing",
        "CAP Theorem",
        "Database Sharding",
        "API Gateway in System Design",
        "Apache Kafka in System Design",
        "Caching System Design"
    ];

    for (let q of queries) {
        let url = await getGFGUrl(q);
        console.log(`${q} -> ${url}`);
    }
}
run();
