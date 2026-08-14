fetch('https://wandbox.org/api/list.json')
  .then(res => res.json())
  .then(data => {
      const javaCompilers = data.filter(d => d.language === 'Java');
      console.log('Available Java compilers:');
      javaCompilers.forEach(j => console.log(j.name));
  })
  .catch(console.error);
