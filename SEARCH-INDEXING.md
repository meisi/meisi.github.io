# Publication pages and indexing

The homepage remains the interactive site. /papers/ is the statically rendered archive; six selected records have permanent /papers/<slug>/ pages.

## Updating publications

Use papers.json as the publication data source and keep papers-data.js in sync. Preserve array order and existing paper IDs: games and analytics reference paper indices. Selected records carry pageUrl, pageSummary, and paperRecordUrl. When updating publication metadata, also refresh the visible archive, selected pages, citation.bib files, and each page's JSON-LD/citation metadata. Keep summaries grounded in the linked publication, and keep versions distinct.

When adding or editing a page, update sitemap.xml with its real, fragment-free canonical URL and actual modification date. Maintain the homepage's ordinary link to /papers/ so crawlers can discover the archive without JavaScript.

## Search configuration

robots.txt permits general crawling and explicitly permits OAI-SearchBot. This preserves the site's prior open-crawl posture. Search inclusion and ranking are not guaranteed.

Each selected page has a self-canonical URL, ScholarlyArticle structured data, citation metadata, an original summary, source links, and downloadable BibTeX. The homepage identifies Mei Si through Person structured data and verified profile links.

## Account-side steps

Google Search Console and Bing Webmaster Tools ownership verification and sitemap submission have not been performed. They require the owner's authenticated access. Submit https://meisi.github.io/sitemap.xml after verification; inspect the homepage, /papers/, and selected paper URLs. Add the exact verification file or meta token supplied by the service if required; never invent one.

Umami remains installed on the homepage and publication pages. Publication/PDF links retain public paper IDs for event tracking.
