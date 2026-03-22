import express from 'express';
const planets = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//routes
//root route
app.get('/', async (req, res) => {

   let randomImage = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20systemLinks%20to%20an%20external%20site.');
   let randomImageData = await randomImage.json();
   let randomImageIndex = Math.floor(Math.random() * randomImageData.hits.length);
   let randomImageURL = randomImageData.hits[randomImageIndex];
   console.log(randomImageURL);
   res.render('home.ejs', { url: randomImageURL.webformatURL });
});

app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet;
   let planetInfo = planets[`get${planet}`]();
   // console.log(planetInfo);
   res.render('planet.ejs', { planetInfo, planet });
});

app.get('/nasapod', async (req, res) => {
   let date = new Date();
   let formattedDate = date.toISOString().split('T')[0];
   let nasapod = await fetch(`https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=${formattedDate}`);
   let nasapodData = await nasapod.json();
   // console.log(nasapodData);
   res.render('nasapod.ejs', { title: nasapodData.title, date: nasapodData.date, des: nasapodData.explanation, url: nasapodData.url });
});

app.get('/mercury', (req, res) => {
   let mercuryInfo = planets.getMercury();
   // console.log(mercuryInfo);
   res.render('mercury.ejs', { mercuryInfo })
});

app.get('/asteroidsORcomets', (req, res) => {
   let renderInfo = req.query.search;
   let info = planets[`get${renderInfo}`]();
   // console.log(info);
   res.render('astreoid.ejs', { info: renderInfo, def: info.def, imgURL: info.image });
});


app.listen(3000, () => {
   console.log('server started');
});
