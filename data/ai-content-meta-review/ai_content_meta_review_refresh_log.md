# AI Content Meta Review Refresh Log

Use this as a lightweight running record of what each refresh actually did.

Keep it short:

- date
- search scope
- notable sources added
- notable dead ends or rejected classes of results
- gaps that still look thin

For the actual sweep standard and what context to store per estimate, use:

- `data/ai-content-meta-review/ai_content_meta_review_research_protocol.md`

## 2026-04-30 - 2025 and 2026 Research Expansion

- scope: targeted refresh for late-2025 and early-2026 estimates, with extra review of the previous beta monitor row
- added:
  - Apple Music / new uploads (2026)
  - Originality / Canadian car dealership reviews (2025)
  - Originality / house cleaning reviews (2025)
  - Originality / lawn care and landscaping reviews (2025)
  - Originality / Home Depot and Lowe's reviews (2025)
  - Originality / neuroscience abstracts (2025)
  - Originality / luxury hotel reviews (2025)
  - Originality / Amazon Success self-help books (2025)
  - Originality / Amazon pet-loss books (2025)
  - Originality / HEA public comments (2025)
  - Originality / Trustpilot Temu reviews (2025)
  - Originality / holiday recipes (2025)
  - Plastic surgery literature (2025)
  - Turkish online news articles (2026)
- removed:
  - Dead Internet Monitor / discussion posts (2026), because the linked methodology page describes a live beta monitor rather than a fixed, dated published estimate
- notes:
  - kept the new rows narrow by naming the exact corpus or platform in each series label
  - updated the Turkish news row to describe the January 2026 external-validation slice instead of framing it as a multi-year average
  - rejected YouTube Shorts feed-share and AI content-farm network counts as chart dots because they describe recommendations or entity counts rather than a stable content denominator
- gaps still thin:
  - broad fixed 2026 web-content estimates with clear denominators

## 2026-04-24 - Literature Review Upgrade

- scope: upgraded this metric from a lightweight running list to a structured literature-review workflow
- changes:
  - added a dedicated research protocol for the published-estimates chart
  - made the expected sweep explicitly academic-first plus platform-specific plus corpus-specific
  - added a required context set for every candidate estimate, including corpus, modality, denominator, sample size, time window, method type, and why the row is still narrow
  - added specific handling rules for Facebook, Instagram, and X rows so platform-specific estimates do not get stripped of context when turned into chart points
  - added explicit reject classes so traffic, recommendation, survey, and commentary results do not pollute the chart
- outcome:
  - future refreshes should behave much more like an expert literature review and less like an opportunistic source grab
- current target gaps:
  - direct Facebook prevalence estimates with accessible primary sourcing
  - direct Instagram prevalence estimates beyond narrow query-based corpora
  - broader X prevalence estimates that are not limited to one event or one modality

## 2026-04-24 - Source Criteria Loosened

- scope: recalibrated the published-estimates sweep to better match a public-analysis pulse check
- changes:
  - explicitly allowed high-quality news articles, industry research blogs, and analyst writeups when they contain references or enough method detail
  - added a source hierarchy so primary sources still win when available
  - added a deduping rule so repeated reporting of the same estimate does not create fake extra evidence
  - added explicit handling for secondary-source rows when the underlying source cannot be accessed directly
- outcome:
  - future sweeps should be broader without collapsing into junk or duplicated media echoes
- current target gaps:
  - Facebook estimates remain thin but no longer require accessible primary sourcing to be considered
  - Instagram still needs stronger prevalence estimates outside narrow query-based studies

## 2026-04-24 - Year-by-Year Expansion Pass

- scope: first pass under the stricter year-focused sweep standard, with looser but still traceable inclusion rules and explicit preference for more honest dots over fewer over-filtered ones
- added:
  - Turnitin / student papers with >=80% AI writing (2023)
  - Copyleaks / web pages (2024)
  - Turnitin / student papers with >=20% AI writing (2024)
  - AI Forensics / TikTok + Instagram top search results (2025)
  - Deezer / new music uploads (2025)
- notes:
  - platform and institutional newsroom rows were accepted when they carried a clear denominator and a defensible method story
  - the AI Forensics row uses a weighted aggregate across all annotated results because the paper reports multiple platform and country slices under one study-year
- dead ends:
  - a lot of pre-2022 web search results still collapse into commentary, predictions, or uncited summary tables
  - some appealing secondary pages turned out to be source-free rewrites once opened

## 2026-04-24 - 2026 Estimate-Year Follow-up

- scope: targeted follow-up for true 2026 estimate-year rows, plus any missing high-quality late-2025 source that materially improved the chart
- added:
  - AntiSlop / category-balanced web pages (2026)
  - Deezer / new music uploads (2026)
  - Internet Archive / newly published websites (2025)
- dead ends:
  - many 2026 papers and articles were genuinely new publications but still measured 2024 or 2025 content rather than 2026 content
  - many social-platform results were commentary about AI slop, labeling, or authenticity rather than usable prevalence estimates with a denominator
- notes:
  - 2026 remains thin in April 2026; the usable rows are still either early-year snapshots or narrow platform-specific estimates
  - the AntiSlop row uses an equal-weighted aggregate across ten same-sized content categories rather than a median, because the published category sample sizes were uniform
- gaps still thin:
  - direct 2026 Facebook prevalence estimates with a clear denominator
  - direct 2026 Instagram prevalence estimates outside narrow misinformation or hashtag corpora
  - direct 2026 X text-prevalence estimates that are not event-bound

## 2026-04-24 - Broad Public-Analysis Sweep

- scope: broad follow-up across platform-specific public analysis and accessible research pages, with explicit focus on Facebook, Instagram, X/Twitter, LinkedIn, Reddit, and Quora
- added:
  - Originality / Facebook long-form posts (2024) via a secondary writeup preserving the underlying study details after the original URL redirected
  - Originality / LinkedIn long-form posts (2024, 2025)
  - Originality / Quora answers (2024)
  - Originality / Reddit posts (2025)
  - SIMODS / Facebook AI-generated mis/disinformation (2025)
  - SIMODS / Instagram AI-generated mis/disinformation (2025)
  - SIMODS / X/Twitter AI-generated mis/disinformation (2025)
- dead ends:
  - many Instagram and Facebook results were commentary about AI slop, labeling, or user complaints rather than usable prevalence estimates
  - several results reused the same Originality numbers without adding source quality or method detail
- notes:
  - the SIMODS rows are narrow by design and were kept because the platform-specific denominator is explicit
  - the Facebook long-form-post row was kept through a secondary source because the original Originality URL now redirects away from the study
- gaps still thin:
  - direct Instagram prevalence estimates outside misinformation or narrow query-based corpora
  - broader Facebook image or feed-level prevalence estimates
  - broader X text-prevalence estimates that are not event-bound or tied to misinformation-only samples

## 2026-04-22 - Attempt 1

- scope: broad academic-first pass across arXiv, Google Scholar-style web search, and a small number of reputable secondary sources where the original source was weak or inaccessible
- added:
  - Graphite / Common Crawl annual series for new English web articles, 2020-2025
  - ACL social-media platform study
  - Stanford LLM-assisted writing across society study
  - Princeton English Wikipedia new pages study
  - biomedical abstracts study
  - OTSR journal study
  - JAMA Network Open longitudinal study
  - Spennemann active web pages estimate
  - Ahrefs new webpages estimate
  - Pangram / U.S. newspaper study
- dead ends:
  - lots of traffic, bot, referral, and usage stats that were not relevant enough to the content-share question
  - many summaries that just recycled the same Graphite claim
- thin years:
  - 2020 and 2021
  - no credible 2026 row yet

## 2026-04-22 - Attempt 2

- scope: second pass focused on stronger 2024-2025 material, plus Chinese-language search for usable studies
- added:
  - X election images study-year row
  - more JAMA subtype rows before later collapse
  - Chinese master’s-thesis study summary
  - arXiv computer science abstracts row
- dead ends:
  - most Chinese-language results were commentary, policy, or recycled media coverage rather than usable quantitative studies
  - many new hits were still detector demos or unrelated AIGC industry usage claims
- thin years:
  - 2020 and 2021 still sparse
  - 2023 still lighter than 2024-2025

## 2026-04-22 - Study-Year Consolidation

- scope: clean-up pass to enforce one value per study per year
- changes:
  - collapsed multi-row study years to one study-year value
  - used broad overall estimates where available
  - used medians where a study only offered multiple comparable sub-estimates
  - used midpoint for range-style estimates
- outcome:
  - reduced overweighting of 2025 and made the chart trend more defensible

## 2026-04-22 - Broad Follow-up

- scope: deeper academic pass, broader multilingual search, and citation chasing into platform/image/peer-review studies
- added:
  - Twitter profile images prevalence study
  - Pixiv artworks prevalence study
  - ICLR peer reviews study
  - academic peer reviews 2025 study-year row
- dead ends:
  - many promising papers discussed impact or behavior but did not provide a usable prevalence estimate
  - several papers required figure-reading for exact numbers and were skipped for now when the numeric estimate was not clean enough to justify inclusion
- thin years:
  - 2020 and 2021 remain genuinely sparse
  - 2022 is still lighter than 2024-2025

## 2026-04-24 - Thin-Year and 2026 Platform Fill Pass

- scope: targeted year-by-year follow-up aimed at the thinnest years (`2020`, `2021`, `2022`) plus genuinely new `2026` dots, with extra platform-specific attention on Quora, Walmart reviews, Google reviews, and Pinterest
- added:
  - Originality / Quora answers (`2020`, `2022`, `2023`)
  - Originality / Walmart reviews (`2020`, `2021`, `2022`)
  - Originality / Google reviews (`2023`)
  - Originality / Pinterest hiking guides (`2026`)
  - Originality / Pinterest medical diet recipes (`2026`)
- notes:
  - this pass intentionally favored thin years over adding yet more `2024` rows
  - several accepted rows are detector-based platform studies rather than academic papers, which is now explicitly allowed under the broadened public-analysis pulse-check standard
  - the new Pinterest rows are narrow but useful because they provide real `2026` estimate-year dots with clear denominators
- dead ends:
  - many `2020` and `2021` searches still collapsed into policy discussion, adoption surveys, or broad commentary rather than measurable prevalence estimates
  - many social-platform results for Facebook, Instagram, and X still repeated the same handful of studies or offered claims without a recoverable denominator
- gaps still thin:
  - direct `2021` social-platform prevalence estimates outside review or forum ecosystems
  - broader Facebook and Instagram prevalence rows that are not event-bound, misinformation-only, or dependent on a secondary writeup
  - broader `2026` X or Instagram text-prevalence estimates with a clear denominator


## 2026-05-11 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst
  - platform-specific social/video
  - scholarly publishing/medical literature
  - finance/news publishing
- added:
  - Bradshaw et al. / Seeking Alpha articles (2023)
  - Kapwing / new-user YouTube Shorts feed (2025)
  - Jones et al. / biomedical science educational videos (2025)
  - Saner et al. / PubMed medical manuscripts (2024)


## 2026-05-18 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst
  - platform-specific social
  - reviews/e-commerce
  - music/audio
  - web publishing
- added:
  - Originality / Fortune 500 blog articles (2023)
  - Originality / Forbes Business Council posts (2023)
  - Originality / Forbes Business Council posts (2024)
  - Originality / Google reviews (2024)
  - Originality / Flipkart reviews (2024)
  - Originality / TripAdvisor reviews (2024)
  - Originality / Shein reviews (2024)
  - Originality / Myntra reviews (2024)
  - Originality / eBay reviews (2024)


## 2026-05-25 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 12
- lanes searched:
  - broad web/news discovery
  - primary academic/preprint search
  - industry/platform newsroom search
  - social-platform prevalence search
  - web publishing prevalence search
  - scholarly publishing/peer-review search
  - reviews/listings/app-reviews search
  - music/audio platform search
  - code/software repository search
  - medical/scientific literature search
- added:
  - Graphite / Common Crawl new web articles (2026)
  - Balas et al. / ophthalmology manuscripts (2022)
  - Balas et al. / ophthalmology manuscripts (2024)


## 2026-06-01 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst
  - platform-specific reviews
  - scholarly abstracts
- added:
  - Originality / Glassdoor reviews (2022)
  - Originality / Glassdoor reviews (2023)
  - Originality / Glassdoor reviews (2024)
  - Originality / climate change paper abstracts (2020)
  - Originality / climate change paper abstracts (2021)
  - Originality / climate change paper abstracts (2022)
  - Originality / climate change paper abstracts (2023)
  - Originality / climate change paper abstracts (2024)
  - Originality / climate change paper abstracts (2025)
  - Originality / AI-related journal abstracts (2025)
  - Originality / lawyer office reviews (2020)
  - Originality / lawyer office reviews (2021)
  - Originality / lawyer office reviews (2022)
  - Originality / lawyer office reviews (2023)
  - Originality / lawyer office reviews (2024)
  - Originality / lawyer office reviews (2025)
  - Originality / US bank reviews (2020)
  - Originality / US bank reviews (2021)
  - Originality / US bank reviews (2022)
  - Originality / US bank reviews (2023)
  - Originality / US bank reviews (2024)


## 2026-06-08 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform disclosures
  - analyst/blog case studies
  - news/secondary-source tracing
  - platform-specific social/video
  - reviews/e-commerce
  - music/audio
  - games/storefront disclosures
- added:
  - Pangram / global online news articles (2024)
  - Pangram / Amazon front-page product reviews (2026)
  - Totally Human Media / Steam games with disclosed GenAI use (2025)


## 2026-06-15 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst
  - social/platform-specific
  - reviews and commerce
  - news and publishing
  - video/music/games
  - code/software
  - reference chasing
- added:
  - Pangram / ICLR peer reviews (2026)


## 2026-06-22 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform reports
  - news/analyst discovery
  - social-platform-specific sweeps
  - software/code repositories
- added:
  - Kapwing / TikTok new-user feed (2026) (2026)
  - Robbes et al. / GitHub projects with coding-agent adoption (2025) (2025)
  - Robbes et al. / new GitHub projects with coding-agent adoption (2026) (2026)


## 2026-06-29 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform newsroom
  - analyst/blog with methods
  - media discovery for underlying sources
  - social-platform prevalence
  - reviews/e-commerce
  - search-result corpora
  - music uploads
  - peer review / academic writing
- added:
  - Shen & Wang / ICLR peer reviews (2022)
  - Shen & Wang / ICLR peer reviews (2023)
  - Shen & Wang / ICLR peer reviews (2024)
  - Graphite / Google organic search results (2026)


## 2026-07-06 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional summary
  - media/analyst
  - social platforms
  - web publishing
  - reviews
  - news
  - video
  - music
  - code
- added:
  - Graphite / ChatGPT cited reference URLs (2026)


## 2026-07-13 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst discovery
  - social-platform prevalence
  - video/image/music
  - reviews/commerce
  - code/software repositories
- added:
  - Pangram / scanned social-feed posts (2026)
  - SIMODS / TikTok AI-generated mis/disinformation (2025)
  - Scale over Preference / Chinese video-sharing Local Life channel (2025)


## 2026-07-20 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst
- added:
  - Siler / published academic articles (2023)
  - Siler / published academic articles (2025)


## 2026-07-27 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - journal-indexed scholarly publishing
  - industry/platform studies
  - news/analyst discovery
  - social-platform prevalence
  - reviews/e-commerce
  - video/music/platform-specific corpora
- added:
  - McCreery & Naser / engineering abstracts (2023)
  - McCreery & Naser / engineering abstracts (2024)
  - McCreery & Naser / engineering abstracts (2025)


## 2026-08-03 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 31
- lanes searched:
  - broad web/news discovery
  - academic/preprint discovery
  - ACL/ArXiv lane
  - PubMed/medical lane
  - industry/blog/report lane
  - platform-specific social-media lane
  - books/publishing lane
  - reviews/e-commerce lane
  - music/video lane
  - secondary-summary backfill for inaccessible primaries
- added:
  - Reimers & Waldfogel / Amazon ebook new releases (2023)
  - Reimers & Waldfogel / Amazon ebook new releases (2024)
  - Chakrabarty et al. / Amazon self-published genre-fiction ebooks (2026)


## 2026-08-10 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform newsroom
  - institutional/report
  - media/analyst
  - social-platform corpora
  - reviews and marketplaces
  - publishing/news
  - music and games
- added:
  - Pangram / Medium recent posts (2024)
  - Totally Human Media / Steam game library with GenAI disclosures (2026)


## 2026-08-17 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - peer-reviewed biomedical and scholarly publishing
  - industry/platform studies
  - social-platform prevalence
  - reviews and local-platform UGC
  - software/code repositories
  - news/analyst discovery for inaccessible primaries
- added:
  - Holzwarth et al. / PubMed Central open-access biomedical papers (2025)
  - Steel et al. / TikTok complete-slice daily posts (2024)
  - Fortenbach et al. / ophthalmology research articles (2025)


## 2026-08-24 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 13
- lanes searched:
  - academic/preprint
  - peer-reviewed medical and scientometrics
  - industry/platform studies
  - institutional reports
  - media/secondary discovery for inaccessible primaries
  - social-platform prevalence
  - web-page prevalence
  - academic-writing prevalence
  - code prevalence
  - reviews and marketplace sweeps
- added:
  - Pew Research Center / How Much of the Internet Is Written With AI? (2026)
  - Originality / LinkedIn AI Content Study (2026)
  - Larsen et al. / Does scientific writing converge to U.S. English? (2024)


## 2026-08-31 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint discovery
  - peer-reviewed medical publishing
  - industry/platform newsroom posts
  - blog/analyst platform sweeps
  - social-platform prevalence studies
  - web-page prevalence studies
  - code-repository prevalence studies
  - music-upload prevalence studies
  - news coverage for secondary discovery
  - targeted site searches across arXiv, PubMed, ACL, Pangram, Kapwing, Originality, Graphite, Pew, and platform domains
- added:
  - First Page Sage / social media content by platform (2026)
  - Evaluating the Prevalence of Artificial Intelligence-Generated Writing in Plastic Surgery Literature (2024)


## 2026-09-07 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - recent broad web/news sweep since 2026-08-31
  - arXiv and ACL academic/preprint discovery
  - PubMed scholarly prevalence studies
  - SSRN working-paper discovery
  - platform and company newsroom/blog posts
  - industry detector/vendor case studies
  - social-platform prevalence sweeps
  - press-release and corporate-communications corpora
  - music/video/platform upload prevalence lanes
  - older-source backfill for missing 2020+ yearly points
- added:
  - Pangram / PR Newswire press releases (2024)
  - Pangram / PR Newswire press releases (2025)
  - Pangram / PR Newswire press releases (2026)
  - Russell et al. / American newspapers (2025)
  - Brooks et al. / UN country-team press releases (2022)
  - Brooks et al. / UN country-team press releases (2023)
  - Brooks et al. / UN country-team press releases (2024)


## 2026-09-14 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint discovery (arXiv, ACL Anthology, SSRN)
  - biomedical/indexed literature discovery (PubMed, journal landing pages)
  - industry/platform studies (Pangram, Graphite, Copyleaks, Deezer, Amazon-adjacent sources)
  - institutional/news/analyst summaries used only when primary access was incomplete but the estimate remained traceable
- added:
  - Siler / published academic articles (2024)
  - Large Language Model Authorship in Ophthalmic Publications (2024)


## 2026-09-21 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint discovery
  - peer-reviewed journal articles
  - institutional and conference abstracts
  - industry/platform blog and newsroom posts
  - media and analyst summaries used only when they preserved denominator and method detail
  - platform-specific social/web/news/music discovery
  - scholarly publishing and biomedical literature discovery
- added:
  - LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release (2023)
  - LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release (2024)
  - LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release (2025)
  - Large Language Model Authorship in Ophthalmic Publications (2025)
  - Rise of the Machines: The Prevalence and Disclosure of Artificial Intelligence-Generated Text in High-Impact Orthopaedic Journals (2024)
  - Most biomedical publications show signs of LLM-assisted writing (2023)
  - Most biomedical publications show signs of LLM-assisted writing (2024)


## 2026-09-28 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform official reports
  - institutional summaries
  - media/analyst discovery
  - social-platform specific studies
  - online review platforms
  - scholarly writing prevalence
  - music uploads
  - code and software repositories
  - video and image platform studies
- added:
  - Yelp / contributed reviews (2025)
  - Tripadvisor / reviews (2024)
  - Gray / scholarly literature (2023)
  - LigoSocial / LinkedIn longer posts (2023)
  - LigoSocial / LinkedIn longer posts (2024)
  - LigoSocial / LinkedIn longer posts (2025)
  - LigoSocial / LinkedIn longer posts (2026)


## 2026-10-05 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 11
- lanes searched:
  - academic/preprint repositories
  - medical literature indexes
  - industry detector blogs and research pages
  - platform newsroom and transparency pages
  - institutional and policy reports
  - media and analyst discovery for secondary-source leads
- added:
  - Originality / Dead Internet Tracker (2026)
  - Originality / Social Media AI Tracker / LinkedIn (2026)
  - Originality / Canadian Parliament Hansard (2020)
  - Originality / Canadian Parliament Hansard (2021)
  - Originality / Canadian Parliament Hansard (2022)
  - Originality / Canadian Parliament Hansard (2023)
  - Originality / Canadian Parliament Hansard (2024)
  - Originality / Canadian Parliament Hansard (2025)
  - Originality / Canadian Parliament Hansard (2026)
  - Miller et al. / biomedical publishing (2020)
  - Miller et al. / biomedical publishing (2023)


## 2026-10-12 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst discovery
  - social-platform-specific
  - web/article prevalence
  - reviews and product content
  - music/audio uploads
  - government and parliamentary text
- added:
  - Originality / Congressional Record floor turns (2025)
  - Originality / Congressional Record floor turns (2026)
  - Originality / Brown Brothers Media articles (2026)


## 2026-10-19 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint (arXiv, ACL Anthology, PubMed, SSRN)
  - industry/platform newsroom and transparency reports
  - analyst/blog prevalence trackers (Originality, Pangram, Graphite, Ahrefs, First Page Sage)
  - media summaries for discoverability and secondary-source leads
  - platform-specific social media prevalence searches across Facebook, Threads, X, Reddit, TikTok, Instagram
  - reviews, news, music, code, and web-page prevalence lanes
- added:
  - none


## 2026-10-26 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 9
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst discovery
  - social-platform prevalence
  - reviews/marketplaces
  - news and publishing
  - music/audio
  - video/image
  - code/software
- added:
  - How Much Is an AI Token Worth? Scaling Laws for Wild AI-Generated Web Text (2024)
  - How Much Is an AI Token Worth? Scaling Laws for Wild AI-Generated Web Text (2025)
  - How Much Is an AI Token Worth? Scaling Laws for Wild AI-Generated Web Text (2026)
  - Social Media AI Tracker Report: July 2026 (2026)


## 2026-11-02 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint discovery
  - industry/platform reports
  - institutional/transparency reports
  - media/analyst discovery for secondary-to-primary tracing
  - social-platform prevalence queries
  - review-platform and local-search review queries
  - web-page/article prevalence queries
  - music/video/code corpus queries
- added:
  - The uneven rise of AI-generated web content (2026)
  - More than half of recent astronomy papers are written with language-model assistance (2025)
  - More than half of recent astronomy papers are written with language-model assistance (2026)


## 2026-11-09 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint discovery
  - industry and platform blogs/newsrooms
  - institutional and research-center reports
  - media and analyst discovery
  - social-platform prevalence studies
  - webpage and publishing prevalence studies
  - reviews and marketplace content studies
  - legal and government-document corpora
  - medical and scholarly-writing prevalence studies
  - music/video/code/app adjacent lanes for missed estimates
- added:
  - First Page Sage / social media content by platform median (2021)
  - First Page Sage / social media content by platform median (2022)
  - First Page Sage / social media content by platform median (2023)
  - First Page Sage / social media content by platform median (2024)
  - First Page Sage / social media content by platform median (2025)
  - AI-Assisted Writing Across Medical Journals / publication-volume-weighted (2026)
  - Access to Justice in the Age of AI / federal civil complaints (2023)
  - Access to Justice in the Age of AI / federal civil complaints (2024)
  - Access to Justice in the Age of AI / federal civil complaints (2025)
  - Access to Justice in the Age of AI / federal civil complaints (2026)


## 2026-11-16 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - recent web/news and analyst posts since 2026-11-09
  - academic/preprint discovery on arXiv, PubMed, ACL Anthology, SSRN, and DOI pages
  - industry/platform studies on Originality.ai, Graphite, Pangram, Copyleaks, Deezer, and platform-adjacent domains
  - social-platform prevalence studies for TikTok, Instagram, Facebook, X, LinkedIn, and Steam disclosures
  - webpage and publishing prevalence studies
  - reviews, books, and ecommerce content studies
  - image/video/music/code and game-content lanes
  - secondary-source sweeps to locate otherwise hard-to-find primary studies
- added:
  - Originality / Amazon health books (2020)
  - Originality / Amazon health books (2021)
  - Originality / Amazon health books (2022)
  - Originality / Amazon health books (2023)
  - Originality / Amazon health books (2024)
  - Originality / Amazon health books (2025)
  - Originality / Amazon health books (2026)
  - Originality / Amazon religious books (2026)
  - Made With AI / TikTok disclosed AIGC posts (2024)
  - Postdom / TikTok small-business posts labeled as AI (2026)


## 2026-11-23 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - recent web/news sweep since 2026-11-16
  - academic/preprint discovery on arXiv and ACL Anthology
  - PubMed / medRxiv medical-writing prevalence sweep
  - industry and platform newsroom/report sweep
  - social-platform prevalence sweep for Facebook/Instagram/X/TikTok
  - reviews and marketplace sweep
  - video/music prevalence sweep
  - Pangram / Graphite / Originality / Copyleaks targeted site queries
  - secondary coverage used only for discovery and dedupe checks
  - time-series backfill extraction from newly found 2026 sources
- added:
  - AI-Assisted Writing Across Medical Journals (2020)
  - AI-Assisted Writing Across Medical Journals (2021)
  - AI-Assisted Writing Across Medical Journals (2022)
  - AI-Assisted Writing Across Medical Journals (2023)
  - AI-Assisted Writing Across Medical Journals (2024)
  - AI-Assisted Writing Across Medical Journals (2025)
  - Revid / TikTok tracked-index sample (2026)


## 2026-11-30 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - industry/platform
  - institutional/report
  - media/analyst
  - social-platform-specific
  - music/audio
  - video
  - reviews
  - news/publishing
  - medical/scientific writing
- added:
  - Originality / Threads posts (2025)
  - Originality / Threads posts (2026)
  - Tidal / new music uploads (2026)


## 2026-12-07 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic/preprint
  - peer-reviewed medical publishing
  - social-platform/blog-analyst
  - industry/platform reports
  - broad web prevalence
  - reviews/e-commerce
  - video/music/games
  - secondary media discovery for inaccessible primaries
- added:
  - Artificial Intelligence-Generated Content in Manuscripts Submitted to Annals of Neurology (2025)
  - Evolution of Artificial Intelligence Adoption in American Journal of Sports Medicine Abstracts (2025)
  - AI-Generated Instagram Posts: A Comparison of Reach (2026)


## 2026-12-17 - Automated Weekly Recent-Source Sweep

- scope: recent priority plus `2026` missed-source search; older publication dates allowed when discovered
- query iterations reported: 10
- lanes searched:
  - academic / peer-reviewed literature
  - preprints and working papers
  - industry and platform studies
  - institutional and nonprofit reports
  - media and analyst discovery for secondary routing
  - social-platform prevalence studies
  - news and publishing corpora
  - academic-writing corpora
  - gaming / marketplace listings
  - software / code / bug-report corpora
- added:
  - LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release (2020)
  - LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release (2021)
  - LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release (2022)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2020)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2021)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2022)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2023)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2024)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2025)
  - How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations (2026)
  - Who wrote this? Evaluating the reliability of AI detection tools in higher education (2025)
  - Game Slop: 68% of Games on Steam, in Oct. 2026, Had Likely AI Descriptions (2026)
  - Likely AI Writing Found In 19 of 21 Australian News Grant Recipients (2026)
  - Bug Slop: Probable AI Bug Reports Are Overwhelming Security Teams (2024)
  - Bug Slop: Probable AI Bug Reports Are Overwhelming Security Teams (2025)
  - Bug Slop: Probable AI Bug Reports Are Overwhelming Security Teams (2026)
