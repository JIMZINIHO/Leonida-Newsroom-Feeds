const NEWSWIRE_URL = "https://graph.rockstargames.com/graphql";

async function checkNews() {
  const query = `
    {
      posts(locale: "en_us", limit: 100) {
        results {
          id
          title
          url
          created
        }
      }
    }
  `;

  try {
    const response = await fetch(NEWSWIRE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query })
    });

    if (!response.ok) {
      throw new Error(`Newswire returned HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.errors) {
      throw new Error(JSON.stringify(data.errors));
    }

    const posts = data.data.posts.results;

    const gtaVI = posts.filter(post => {
      const text = `${post.title} ${post.url}`.toLowerCase();

      return (
        text.includes("grand-theft-auto-vi") ||
        text.includes("grand theft auto vi") ||
        text.includes("gta-vi")
      );
    });

    console.log("LEONIDA NEWSROOM");
    console.log("GTA VI articles found:", gtaVI.length);

    for (const post of gtaVI) {
      console.log("--------------------");
      console.log(post.title);
      console.log(post.created);
      console.log(post.url);
    }

  } catch (error) {
    console.error("Newsroom error:", error.message);
    process.exitCode = 1;
  }
}

checkNews();
