# Book of Trillions
A plasma stablecoin project
Understanding stablecoins beyond the basics.

Read the guides, pull up live on-chain data, then find out if you are Trillions material.

Live site: bookoftrillions.vercel.app

What this is

Book of Trillions is a small stablecoin library built for teaching people about stablecoins in plain language. Most people meet stablecoins as a price on a screen, one dollar in and one dollar out, and never learn what sits behind that promise. This project closes that gap.

It works in three steps:

1. Read the guides in the library, from beginner level up.

2. Check the live on-chain data, so what you read meets real numbers.

3. Test yourself with the quiz and find out if you are Trillions material.

Who it is for
•  New to stablecoins and want the basics explained without the jargon first.
•  Already using stablecoins and want to understand what backs them and where the risk sits.
•  Curious about Plasma and how a network built for stablecoin payments works.
•  Following regulation and want the GENIUS Act explained in one place.
•  Builders, researchers, and community leads who teach stablecoins to other people and need a simple library to point them to.

How to use it

1. Open the live site.

2. Enter the library and start with Stablecoin (beginners), even if you think you know the basics. It sets up everything after it.

3. Move to Stablecoin (intermediate), then Plasma Education and the GENIUS Act guide in any order.

4. Open the live data on Dune and compare the numbers with what the guides describe.

5. Take the quiz. If a question catches you out, that guide is worth a second read.

Run it locally

Book of Trillions is a static site made of plain web pages, so there is nothing to install and no build step. Clone the repository, then serve the folder with any static file server. For example, with Python:

git clone https://github.com/SerBinance/bookoftrillions.git
cd bookoftrillions
python3 -m http.server 8000
Then open http://localhost:8000 in your browser.

The main pages are:
•  edu.html - the library shelf holding the four guides
•  lib1.html to lib4.html - the four guides themselves
•  images/ - the book artwork used across the site

Contributing

Spotted a mistake in a guide, a number that needs updating, or a topic the library should cover next? Open an issue and say what you found. Small corrections and clear suggestions are welcome, especially ones that make a guide easier for a first time reader to follow.

About me
It was built by Nnamdi Nwoke, also known as Ser B, a researcher, front end developer, and project advisor who placed second at the Plasma stablecoins collective. Book of Trillions is part of his work teaching people about stablecoins, alongside his research and community work.

More of his work: sites.google.com/view/serb-research/work

A quick note
Book of Trillions is for education. It explains how stablecoins work so you can ask better questions and check the data yourself. It is not financial advice, and nothing here is a recommendation to buy, sell, or hold any asset.

All the learning pages live in the HTML files folder. Open them in a browser, no setup needed.
