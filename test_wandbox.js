const data = {
    compiler: 'openjdk-jdk-21+35',
    code: 'public class Main { public static void main(String[] args) { System.out.println("Hello"); } }',
    save: false
};

fetch('https://wandbox.org/api/compile.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
.then(r => r.text())
.then(console.log)
.catch(console.error);
