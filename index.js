const Parser = require("rss-parser");

const parser = new Parser();

const FEEDS = [
  {
    name: "Rockstar Newswire",
    url: "https://www.rockstargames.com/newswire"
  }
];

async function checkFeeds() {
  for (const feed of FEEDS) {
    try {
      const result = await parser.parseURL(feed.url);
      console.log(`Checking ${feed.name}`);

      for (const item of result.items) {
        console.log(item.title);
        console.log(item.link);
      }
    } catch (error) {
      console.error(`Could not check ${feed.name}:`, error.message);
    }
  }
}

checkFeeds();
