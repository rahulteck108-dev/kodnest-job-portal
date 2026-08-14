const data = {
  "language": "java",
  "version": "*",
  "files": [
    {
      "name": "Main.java",
      "content": "public class Main { public static void main(String[] args) { System.out.println(\"Hello from Piston\"); } }"
    }
  ]
};

fetch('https://emkc.org/api/v2/piston/execute', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
.then(r => r.text())
.then(console.log)
.catch(console.error);
