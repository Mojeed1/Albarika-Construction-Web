async function getDaddyJoke() {
    try {
    const response = await fetch('https://api.tvmaze.com/lookup/shows?thetvdb=81189');
    const info = await response.json();
    console.log(info);

    const res = await fetch('https://api.tvmaze.com/lookup/shows?thetvdb=81189');
    const post = await res.json();
    console.log("This the URL link " + post.url);

    const re = await fetch('https://api.tvmaze.com/lookup/shows?thetvdb=81189');
    const m = await re.json();
    console.log("The Medium is " + info.name);

    const r = await fetch('https://api.tvmaze.com/lookup/shows?thetvdb=81189');
    const d = await r.json();
    console.log("The name of the Drama is " + d.Drama);
    }
    catch(error) {
        console.log("There is an error somewhere: " + error);
    }
    
}getDaddyJoke();