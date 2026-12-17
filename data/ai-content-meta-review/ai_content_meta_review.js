window.__AI_CONTENT_META_REVIEW_SNAPSHOT__ = {
    "question": "How much of the content on the internet is AI generated?",
    "lastRefreshed": "2026-12-17",
    "rows": [
        {
            "series": "AI-Assisted Writing Across Medical Journals",
            "year": 2020,
            "value": "1.0%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The study implies a 1.0% median prevalence of AI-generated text across sampled medical-journal abstracts in 2020. It sampled up to 200 abstracts per journal-year and used GPTZero with journal-specific thresholds calibrated to a 1% pre-AI false-positive rate. This row is an approximate median reconstructed from Figure 1 journal slices rather than a published volume-weighted 2020 aggregate.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2020,
            "value": "2.48%",
            "source": "https://docs.google.com/spreadsheets/d/1WamFyVahPDtAPFtvly30BG2QjyA-L1KYkO2UEYGKKcg/edit?gid=0",
            "notes": "Graphite estimated that 2.48% of newly published English web articles in 2020 were AI-generated. It filtered Common Crawl pages by article markup, English language, and publish date, then classified them with Surfer's AI detector using a greater-than-50% threshold. This is one of the closest direct measures in the table, but it only covers newly published English articles and depends on detector performance.",
            "publication_date": "2024-05-07"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2020,
            "value": "0.0%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 0.0% of US STEM PhD dissertations filed in 2020 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The measure is abstract-based and the paper treats pre-2023 near-zero values as a validation check rather than evidence of meaningful AI use.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release",
            "year": 2020,
            "value": "0.8%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05805-9",
            "notes": "The study estimates that 0.8% of DOI-linked arXiv papers published in 2020 were LLM-assisted. It applies a paper-level classifier to a multidisciplinary arXiv-linked corpus of 234,073 papers published from 2019 to 2025. The corpus is arXiv-linked rather than all scholarly publishing, and the authors note some early-year positives may reflect false positives.",
            "publication_date": "2026-09-17"
        },
        {
            "series": "Miller et al. / biomedical publishing",
            "year": 2020,
            "value": "21.7%",
            "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10277011/",
            "notes": "21.7% of sampled MEDLINE randomized-trial abstracts in the first half of 2020 had a >=90% predicted probability of AI-generated text. The study randomly sampled 30 abstracts per quarter from January 2020 to March 2023 and scored them with Originality.AI after validating the detector on control sets. It only covers biomedical RCT abstracts and relies on a detector threshold rather than direct attribution.",
            "publication_date": "2023-05-19"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2020,
            "value": "2.7%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in 2020, 2.7% were flagged as likely AI-written. Originality.ai scanned book-sample text from 225 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2020,
            "value": "0.3%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "0.3% of qualifying English House of Commons turns in 2020 were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / climate change paper abstracts",
            "year": 2020,
            "value": "5.10%",
            "source": "https://originality.ai/blog/ai-climate-change-paper-abstracts",
            "notes": "This study found 5.10% likely AI-generated climate change paper abstracts in 2020. It pulled up to 500 OpenAlex abstracts per year matching 'climate change' and scored 50+ word abstracts with the Originality.ai API. It is keyword-based, limited to sampled abstracts, and relies on a vendor detector rather than disclosure data.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / lawyer office reviews",
            "year": 2020,
            "value": "0%",
            "source": "https://originality.ai/blog/ai-lawyer-office-reviews",
            "notes": "The study estimates 0% AI-generated lawyer office reviews in the United States for 2020 among 100-plus-word reviews. It scraped Google Places data for 49 city-state pairs and flagged reviews over a 0.5 Originality.ai score. It covers one review corpus only and depends on a vendor detection model.",
            "publication_date": "2025-11-01"
        },
        {
            "series": "Originality / Quora answers",
            "year": 2020,
            "value": "3.06%",
            "source": "https://originality.ai/blog/ai-quora-answers-study",
            "notes": "Originality.AI estimated that 3.06% of English-language Quora answers in 2020 were likely AI-generated. It scraped public Quora answers across multiple topics, kept answers of at least 50 words, and ran them through its detector. This is a direct platform-specific answer estimate, but it depends on scraper coverage and detector performance.",
            "publication_date": "2025-10-23"
        },
        {
            "series": "Originality / US bank reviews",
            "year": 2020,
            "value": "0.79%",
            "source": "https://originality.ai/blog/ai-us-bank-reviews",
            "notes": "The study estimates 0.79% AI-generated customer reviews for United States banks in 2020. It analyzed over 19000 reviews from 47 banks and classified them with Originality.ai. It covers one banking corpus only and uses a vendor detector with very low estimated rates.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Originality / Walmart reviews",
            "year": 2020,
            "value": "4.55%",
            "source": "https://originality.ai/blog/ai-walmart-reviews",
            "notes": "Originality.AI estimated that 4.55% of Walmart product reviews in 2020 were likely AI-generated. It analyzed Walmart mobile-app reviews of at least 50 words and classified them with its detector across a year-by-year series. This is a detector-based estimate inside one retail-review platform, not a broad web-content measure.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "AI-Assisted Writing Across Medical Journals",
            "year": 2021,
            "value": "1.0%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The study implies a 1.0% median prevalence of AI-generated text across sampled medical-journal abstracts in 2021. It sampled up to 200 abstracts per journal-year and used GPTZero with journal-specific thresholds calibrated to a 1% pre-AI false-positive rate. This row is an approximate median reconstructed from Figure 1 journal slices rather than a published volume-weighted 2021 aggregate.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "First Page Sage / social media content by platform median",
            "year": 2021,
            "value": "5.0%",
            "source": "https://firstpagesage.com/seo-blog/ai-content-creation-statistics-report",
            "notes": "The report implies a 5% median AI-generated share across five major social platforms in 2021. It sampled about 1.7 million public posts, normalized cross-platform results, and published a historical 2021-2026 platform table. The 2021 figure is a modeled historical median from five platform slices, not a direct all-social-media census.",
            "publication_date": "2026-10-28"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2021,
            "value": "3.06%",
            "source": "https://docs.google.com/spreadsheets/d/1WamFyVahPDtAPFtvly30BG2QjyA-L1KYkO2UEYGKKcg/edit?gid=0",
            "notes": "Graphite estimated that 3.06% of newly published English web articles in 2021 were AI-generated. It filtered Common Crawl pages by article markup, English language, and publish date, then classified them with Surfer's AI detector using a greater-than-50% threshold. This is one of the closest direct measures in the table, but it only covers newly published English articles and depends on detector performance.",
            "publication_date": "2024-05-07"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2021,
            "value": "0.0%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 0.0% of US STEM PhD dissertations filed in 2021 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The measure is abstract-based and the paper treats pre-2023 near-zero values as a validation check rather than evidence of meaningful AI use.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release",
            "year": 2021,
            "value": "1.0%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05805-9",
            "notes": "The study estimates that 1.0% of DOI-linked arXiv papers published in 2021 were LLM-assisted. It applies a paper-level classifier to a multidisciplinary arXiv-linked corpus of 234,073 papers published from 2019 to 2025. The corpus is arXiv-linked rather than all scholarly publishing, and the authors note some early-year positives may reflect false positives.",
            "publication_date": "2026-09-17"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2021,
            "value": "5.6%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in 2021, 5.6% were flagged as likely AI-written. Originality.ai scanned book-sample text from 301 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2021,
            "value": "0.5%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "0.5% of qualifying English House of Commons turns in 2021 were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / climate change paper abstracts",
            "year": 2021,
            "value": "16.00%",
            "source": "https://originality.ai/blog/ai-climate-change-paper-abstracts",
            "notes": "This study found 16.00% likely AI-generated climate change paper abstracts in 2021. It pulled up to 500 OpenAlex abstracts per year matching 'climate change' and scored 50+ word abstracts with the Originality.ai API. It is keyword-based, limited to sampled abstracts, and relies on a vendor detector rather than disclosure data.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / lawyer office reviews",
            "year": 2021,
            "value": "0%",
            "source": "https://originality.ai/blog/ai-lawyer-office-reviews",
            "notes": "The study estimates 0% AI-generated lawyer office reviews in the United States for 2021 among 100-plus-word reviews. It scraped Google Places data for 49 city-state pairs and flagged reviews over a 0.5 Originality.ai score. It covers one review corpus only and depends on a vendor detection model.",
            "publication_date": "2025-11-01"
        },
        {
            "series": "Originality / US bank reviews",
            "year": 2021,
            "value": "1.37%",
            "source": "https://originality.ai/blog/ai-us-bank-reviews",
            "notes": "The study estimates 1.37% AI-generated customer reviews for United States banks in 2021. It analyzed over 19000 reviews from 47 banks and classified them with Originality.ai. It covers one banking corpus only and uses a vendor detector with very low estimated rates.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Originality / Walmart reviews",
            "year": 2021,
            "value": "5.19%",
            "source": "https://originality.ai/blog/ai-walmart-reviews",
            "notes": "Originality.AI estimated that 5.19% of Walmart product reviews in 2021 were likely AI-generated. It analyzed Walmart mobile-app reviews of at least 50 words and classified them with its detector across a year-by-year series. This is a detector-based estimate inside one retail-review platform, not a broad web-content measure.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "ACL social media platforms",
            "year": 2022,
            "value": "1.77%",
            "source": "https://arxiv.org/abs/2412.18148",
            "notes": "The study-year median across Medium, Quora, and Reddit put AI-generated social-media posts at 1.77% in 2022. The paper trained and selected an AIGT detector, then applied it to a 2.4 million post corpus spanning January 2022 to October 2024. This gives one value for a major social-content dataset, but it remains platform-bound and detector-dependent.",
            "publication_date": "2024-12-24"
        },
        {
            "series": "AI-Assisted Writing Across Medical Journals",
            "year": 2022,
            "value": "1.0%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The study implies a 1.0% median prevalence of AI-generated text across sampled medical-journal abstracts in 2022. It sampled up to 200 abstracts per journal-year and used GPTZero with journal-specific thresholds calibrated to a 1% pre-AI false-positive rate. This row is an approximate median reconstructed from Figure 1 journal slices rather than a published volume-weighted 2022 aggregate.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "Balas et al. / ophthalmology manuscripts",
            "year": 2022,
            "value": "4.95%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/41016415/",
            "notes": "This study estimated a mean AI publication score of 4.95% for ophthalmology manuscripts in 2022. It used a retrospective bibliographic analysis of ophthalmology manuscripts and computed an AI-derived prevalence score across the corpus. This is a detector-like proxy in one medical specialty and is narrower than general scientific publishing or the web.",
            "publication_date": "2025-10-10"
        },
        {
            "series": "Brooks et al. / UN country-team press releases",
            "year": 2022,
            "value": "1.6%",
            "source": "https://aclanthology.org/2024.wikinlp-1.12/",
            "notes": "It found 1.6% of UN country-team press releases published in 2022 were flagged as AI-generated. The study collected 8,326 press releases across 60 country teams and scored them with GPTZero at a 0.5 threshold. This is a detector-based lower-bound estimate and translations may inflate flags.",
            "publication_date": "2024-11-05"
        },
        {
            "series": "First Page Sage / social media content by platform median",
            "year": 2022,
            "value": "9.0%",
            "source": "https://firstpagesage.com/seo-blog/ai-content-creation-statistics-report",
            "notes": "The report implies a 9% median AI-generated share across five major social platforms in 2022. It sampled about 1.7 million public posts, normalized cross-platform results, and published a historical 2021-2026 platform table. The 2022 figure is a modeled historical median from five platform slices, not a direct all-social-media census.",
            "publication_date": "2026-10-28"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2022,
            "value": "6.81%",
            "source": "https://docs.google.com/spreadsheets/d/1WamFyVahPDtAPFtvly30BG2QjyA-L1KYkO2UEYGKKcg/edit?gid=0",
            "notes": "Graphite estimated that 6.81% of newly published English web articles in 2022 were AI-generated. It filtered Common Crawl pages by article markup, English language, and publish date, then classified them with Surfer's AI detector using a greater-than-50% threshold. This is one of the closest direct measures in the table, but it only covers newly published English articles and depends on detector performance.",
            "publication_date": "2024-05-07"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2022,
            "value": "0.0%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 0.0% of US STEM PhD dissertations filed in 2022 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The measure is abstract-based and the paper treats pre-2023 near-zero values as a validation check rather than evidence of meaningful AI use.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "JAMA Network Open medical literature",
            "year": 2022,
            "value": "0.0%",
            "source": "https://arxiv.org/abs/2603.19316",
            "notes": "The January 2022 baseline put significant AI-generated text at 0.0% of JAMA Network Open articles. The study uses Originality.AI on a monthly series covering original investigations, research letters, and invited commentaries from January 2022 through March 2025. This is a narrow but still direct content-share estimate for one medical publishing venue.",
            "publication_date": "2026-03-15"
        },
        {
            "series": "LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release",
            "year": 2022,
            "value": "1.0%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05805-9",
            "notes": "The study estimates that 1.0% of DOI-linked arXiv papers published in 2022 were LLM-assisted. It applies a paper-level classifier to a multidisciplinary arXiv-linked corpus of 234,073 papers published from 2019 to 2025. The corpus is arXiv-linked rather than all scholarly publishing, and the authors note some early-year positives may reflect false positives.",
            "publication_date": "2026-09-17"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2022,
            "value": "9%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in 2022, 9% were flagged as likely AI-written. Originality.ai scanned book-sample text from 234 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2022,
            "value": "0.4%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "0.4% of qualifying English House of Commons turns in 2022 were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / climate change paper abstracts",
            "year": 2022,
            "value": "13.00%",
            "source": "https://originality.ai/blog/ai-climate-change-paper-abstracts",
            "notes": "This study found 13.00% likely AI-generated climate change paper abstracts in 2022. It pulled up to 500 OpenAlex abstracts per year matching 'climate change' and scored 50+ word abstracts with the Originality.ai API. It is keyword-based, limited to sampled abstracts, and relies on a vendor detector rather than disclosure data.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / Glassdoor reviews",
            "year": 2022,
            "value": "6.18%",
            "source": "https://originality.ai/blog/ai-glassdoor-reviews",
            "notes": "This study found 6.18% likely AI-written Glassdoor review 'Pros' text for S&P 500 companies in 2022. It aggregated S&P 500 company reviews and ran Originality.ai on Pros fields longer than 50 words. It measures only one section of employee reviews and depends on a vendor detector.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Originality / lawyer office reviews",
            "year": 2022,
            "value": "2.04%",
            "source": "https://originality.ai/blog/ai-lawyer-office-reviews",
            "notes": "The study estimates 2.04% AI-generated lawyer office reviews in the United States for 2022 among 100-plus-word reviews. It scraped Google Places data for 49 city-state pairs and flagged reviews over a 0.5 Originality.ai score. It covers one review corpus only and depends on a vendor detection model.",
            "publication_date": "2025-11-01"
        },
        {
            "series": "Originality / Quora answers",
            "year": 2022,
            "value": "6.93%",
            "source": "https://originality.ai/blog/ai-quora-answers-study",
            "notes": "Originality.AI estimated that 6.93% of English-language Quora answers in 2022 were likely AI-generated. It scraped public Quora answers across multiple topics, kept answers of at least 50 words, and ran them through its detector. This is a direct platform-specific answer estimate, but it depends on scraper coverage and detector performance.",
            "publication_date": "2025-10-23"
        },
        {
            "series": "Originality / US bank reviews",
            "year": 2022,
            "value": "1.85%",
            "source": "https://originality.ai/blog/ai-us-bank-reviews",
            "notes": "The study estimates 1.85% AI-generated customer reviews for United States banks in 2022. It analyzed over 19000 reviews from 47 banks and classified them with Originality.ai. It covers one banking corpus only and uses a vendor detector with very low estimated rates.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Originality / Walmart reviews",
            "year": 2022,
            "value": "5.40%",
            "source": "https://originality.ai/blog/ai-walmart-reviews",
            "notes": "Originality.AI estimated that 5.40% of Walmart product reviews in 2022 were likely AI-generated. It analyzed Walmart mobile-app reviews of at least 50 words and classified them with its detector across a year-by-year series. This is a detector-based estimate inside one retail-review platform, not a broad web-content measure.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "OTSR orthopedics journal articles",
            "year": 2022,
            "value": "10.30%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/37776949/",
            "notes": "The mean AI-generation score was 10.30% for OTSR orthopedics articles published before November 2022. The study ran ZeroGPT on the body plus abstract of 425 articles published from February 2022 to September 2023. This is a direct estimate within a defined journal corpus, though detector choice and single-journal scope are clear limitations.",
            "publication_date": "2023-09-29"
        },
        {
            "series": "Shen & Wang / ICLR peer reviews",
            "year": 2022,
            "value": "0.10%",
            "source": "https://arxiv.org/abs/2602.00319",
            "notes": "The paper estimated that 0.10% of ICLR 2022 peer reviews were AI-generated. It trained a detector on real and synthetic 2021 ICLR reviews and applied it to 1,937 2022 reviews. The estimate is detector-based and likely misses lighter AI editing.",
            "publication_date": "2026-01-30"
        },
        {
            "series": "Access to Justice in the Age of AI / federal civil complaints",
            "year": 2023,
            "value": "1.0%",
            "source": "https://avshah1.github.io/assets/pdf/papers/pro-se/Pro_Se_Automation.pdf",
            "notes": "The paper estimates that 1.0% of sampled federal civil complaints filed in 2023 contained AI-generated text. It used the Pangram detector on 200 random complaints for the year after removing PACER boilerplate. The RECAP archive is incomplete and may undercount some filings.",
            "publication_date": "2026-05-21"
        },
        {
            "series": "AI-Assisted Writing Across Medical Journals",
            "year": 2023,
            "value": "4.5%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The study implies a 4.5% median prevalence of AI-generated text across sampled medical-journal abstracts in 2023. It sampled up to 200 abstracts per journal-year and used GPTZero with journal-specific thresholds calibrated to a 1% pre-AI false-positive rate. This row is an approximate median reconstructed from Figure 1 journal slices rather than a published volume-weighted 2023 aggregate.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "Bradshaw et al. / Seeking Alpha articles",
            "year": 2023,
            "value": "13.4%",
            "source": "https://papers.ssrn.com/sol3/Delivery.cfm/5226562.pdf?abstractid=5226562&mirid=1",
            "notes": "The paper reports that AI-generated articles rose to 13.4% of all Seeking Alpha articles after ChatGPT’s launch. It tracks firm-specific financial-analysis articles on Seeking Alpha and estimates AI use over time in a platform-specific corpus. The estimate is narrow to one investing platform and the abstract does not fully expose the identification procedure.",
            "publication_date": "2025-05-06"
        },
        {
            "series": "Brooks et al. / UN country-team press releases",
            "year": 2023,
            "value": "12.5%",
            "source": "https://aclanthology.org/2024.wikinlp-1.12/",
            "notes": "It found 12.5% of UN country-team press releases published in 2023 were flagged as AI-generated. The study collected 8,326 press releases across 60 country teams and scored them with GPTZero at a 0.5 threshold. This is a detector-based lower-bound estimate and translations may inflate flags.",
            "publication_date": "2024-11-05"
        },
        {
            "series": "First Page Sage / social media content by platform median",
            "year": 2023,
            "value": "16.0%",
            "source": "https://firstpagesage.com/seo-blog/ai-content-creation-statistics-report",
            "notes": "The report implies a 16% median AI-generated share across five major social platforms in 2023. It sampled about 1.7 million public posts, normalized cross-platform results, and published a historical 2021-2026 platform table. The 2023 figure is a modeled historical median from five platform slices, not a direct all-social-media census.",
            "publication_date": "2026-10-28"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2023,
            "value": "31.61%",
            "source": "https://docs.google.com/spreadsheets/d/1WamFyVahPDtAPFtvly30BG2QjyA-L1KYkO2UEYGKKcg/edit?gid=0",
            "notes": "Graphite estimated that 31.61% of newly published English web articles in 2023 were AI-generated. It filtered Common Crawl pages by article markup, English language, and publish date, then classified them with Surfer's AI detector using a greater-than-50% threshold. This is one of the closest direct measures in the table, but it only covers newly published English articles and depends on detector performance.",
            "publication_date": "2024-05-07"
        },
        {
            "series": "Gray / scholarly literature",
            "year": 2023,
            "value": "1.0%",
            "source": "https://arxiv.org/abs/2403.16887",
            "notes": "Gray estimated that slightly over 1.0% of 2023 scholarly articles were LLM-assisted, or at least 60,000 papers. The study inferred prevalence from disproportionate increases in marker words associated with LLM output across the scholarly literature. It is a lower-bound heuristic estimate rather than a direct detector-based count.",
            "publication_date": "2024-03-25"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2023,
            "value": "2.0%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 2.0% of US STEM PhD dissertations filed in 2023 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The measure is abstract-based and the paper notes PhD research appears to lag journal publishing in adoption.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "LigoSocial / LinkedIn longer posts",
            "year": 2023,
            "value": "47.0%",
            "source": "https://ligosocial.com/research/ai-linkedin-posts",
            "notes": "LigoSocial found a 47.0% study-year median share of longer LinkedIn posts in its tracked author sample that read as AI in 2023. The report scored 106,964 posts of 300+ characters with a calibrated AI judge and we use the study-year median of the reported 2023 half-year values of 44% and 50%. The sample is not all of LinkedIn because it only covers authors who used an AI assistant at some point and the judge has a 20% pre-ChatGPT false-positive floor.",
            "publication_date": "2026-09-25"
        },
        {
            "series": "LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release",
            "year": 2023,
            "value": "2.2%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05805-9",
            "notes": "The study estimated that 2.2% of papers in a multidisciplinary arXiv–Crossref corpus showed signs of LLM-assisted writing in 2023. It trained a supervised classifier on pre-LLM human abstracts and AI-generated rewrites, then applied it to 234,073 papers published from 2019 to 2025. The corpus is arXiv-linked and abstract-based, so it is narrower than all scholarly publishing.",
            "publication_date": "2026-09-11"
        },
        {
            "series": "McCreery & Naser / engineering abstracts",
            "year": 2023,
            "value": "10.0%",
            "source": "LLM-Assisted writing in engineering is associated with higher citations as evidenced from 1.17 million papers",
            "notes": "The study estimates that 10.0% of engineering abstracts published in 2023 exceeded a pre-LLM 95th-percentile marker threshold across five engineering fields plus computer science benchmark data. It sampled 1.17 million abstracts from 2019 to 2025 and inferred LLM assistance from shifts in a 228-marker lexicon rather than article-level detector labels. This is a statistical proxy for likely LLM assistance in abstracts, not a direct classification of whole papers.",
            "publication_date": "2026-07-24"
        },
        {
            "series": "Miller et al. / biomedical publishing",
            "year": 2023,
            "value": "36.7%",
            "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10277011/",
            "notes": "36.7% of sampled MEDLINE randomized-trial abstracts in the first quarter of 2023 had a >=90% predicted probability of AI-generated text. The study randomly sampled 30 abstracts per quarter from January 2020 to March 2023 and scored them with Originality.AI after validating the detector on control sets. It only covers biomedical RCT abstracts and relies on a detector threshold rather than direct attribution.",
            "publication_date": "2023-05-19"
        },
        {
            "series": "Most biomedical publications show signs of LLM-assisted writing",
            "year": 2023,
            "value": "19.0%",
            "source": "https://phys.org/news/2026-08-marker-words-sharp-ai-biomedical.html",
            "notes": "Phys.org reports that 19.0% of open-access biomedical papers in PubMed Central showed signs of LLM-assisted writing or editing in 2023. The estimate is based on shifts in 379 LLM-associated marker words across a large corpus of full-text papers. It is an indirect corpus-level signal reported by a secondary source rather than direct proof of author workflow.",
            "publication_date": "2026-08-24"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2023,
            "value": "20.9%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in 2023, 20.9% were flagged as likely AI-written. Originality.ai scanned book-sample text from 373 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2023,
            "value": "0.8%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "0.8% of qualifying English House of Commons turns in 2023 were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / climate change paper abstracts",
            "year": 2023,
            "value": "17.20%",
            "source": "https://originality.ai/blog/ai-climate-change-paper-abstracts",
            "notes": "This study found 17.20% likely AI-generated climate change paper abstracts in 2023. It pulled up to 500 OpenAlex abstracts per year matching 'climate change' and scored 50+ word abstracts with the Originality.ai API. It is keyword-based, limited to sampled abstracts, and relies on a vendor detector rather than disclosure data.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / Forbes Business Council posts",
            "year": 2023,
            "value": "12.0%",
            "source": "https://originality.ai/blog/ai-forbes-business-council-study",
            "notes": "The study found that 12.0% of Forbes Business Council posts published in 2023 were likely AI-generated. It scanned 3,906 2023 posts with Originality.ai’s detector and counted 469 as likely AI. The estimate is specific to one paid contributor platform and depends on detector thresholds.",
            "publication_date": "2025-12-02"
        },
        {
            "series": "Originality / Fortune 500 blog articles",
            "year": 2023,
            "value": "10.86%",
            "source": "https://originality.ai/blog/ai-generated-content-dominates-on-some-fortune-500-sites",
            "notes": "The study found that 10.86% of 3,900 articles from official Fortune 500 company blogs were likely AI-generated in a November 2023 snapshot. It ran Originality.ai’s detector on blog articles from 246 Fortune 500 blogs and compared article length with AI flags. The estimate is a one-month, company-blog snapshot rather than a broader web benchmark.",
            "publication_date": "2025-11-10"
        },
        {
            "series": "Originality / Glassdoor reviews",
            "year": 2023,
            "value": "16.93%",
            "source": "https://originality.ai/blog/ai-glassdoor-reviews",
            "notes": "This study found 16.93% likely AI-written Glassdoor review 'Pros' text for S&P 500 companies in 2023. It aggregated S&P 500 company reviews and ran Originality.ai on Pros fields longer than 50 words. It measures only one section of employee reviews and depends on a vendor detector.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Originality / Google reviews",
            "year": 2023,
            "value": "12.21%",
            "source": "https://originality.ai/blog/ai-google-reviews-study",
            "notes": "Originality.AI estimated that 12.21% of Google reviews in 2023 were likely AI-generated. It analyzed Google reviews with its detector and reported a year-by-year series from 2019 to 2024. This is a broad review-platform estimate, but it is detector-based and limited to review text rather than general web content.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / lawyer office reviews",
            "year": 2023,
            "value": "13.6%",
            "source": "https://originality.ai/blog/ai-lawyer-office-reviews",
            "notes": "The study estimates 13.6% AI-generated lawyer office reviews in the United States for 2023 among 100-plus-word reviews. It scraped Google Places data for 49 city-state pairs and flagged reviews over a 0.5 Originality.ai score. It covers one review corpus only and depends on a vendor detection model.",
            "publication_date": "2025-11-01"
        },
        {
            "series": "Originality / Quora answers",
            "year": 2023,
            "value": "11.86%",
            "source": "https://originality.ai/blog/ai-quora-answers-study",
            "notes": "Originality.AI estimated that 11.86% of English-language Quora answers in 2023 were likely AI-generated. It scraped public Quora answers across multiple topics, kept answers of at least 50 words, and ran them through its detector. This is a direct platform-specific answer estimate, but it depends on scraper coverage and detector performance.",
            "publication_date": "2025-10-23"
        },
        {
            "series": "Originality / US bank reviews",
            "year": 2023,
            "value": "3.08%",
            "source": "https://originality.ai/blog/ai-us-bank-reviews",
            "notes": "The study estimates 3.08% AI-generated customer reviews for United States banks in 2023. It analyzed over 19000 reviews from 47 banks and classified them with Originality.ai. It covers one banking corpus only and uses a vendor detector with very low estimated rates.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "OTSR orthopedics journal articles",
            "year": 2023,
            "value": "15.64%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/37776949/",
            "notes": "The mean AI-generation score was 15.64% for OTSR orthopedics articles published after November 2022. The study ran ZeroGPT on the body plus abstract of 425 articles published from February 2022 to September 2023. This is a direct estimate within a defined journal corpus, though detector choice and single-journal scope are clear limitations.",
            "publication_date": "2023-09-29"
        },
        {
            "series": "Reimers & Waldfogel / Amazon ebook new releases",
            "year": 2023,
            "value": "30%",
            "source": "https://officechai.com/ai/half-the-ebooks-published-on-amazon-are-now-written-by-ai/",
            "notes": "A secondary summary of the NBER books paper reports that AI-detected titles made up 30% of Amazon ebook releases in 2023. It says the researchers ran AI detection on more than 50,000 randomly sampled titles from Amazon new-release data. The exact annual share is coming through a secondary route because the underlying NBER paper was found but not directly accessible here.",
            "publication_date": "2026-06-18"
        },
        {
            "series": "Shen & Wang / ICLR peer reviews",
            "year": 2023,
            "value": "0.00%",
            "source": "https://arxiv.org/abs/2602.00319",
            "notes": "The paper estimated that 0.00% of ICLR 2023 peer reviews were AI-generated. It trained a detector on real and synthetic 2021 ICLR reviews and applied it to 1,887 2023 reviews. The estimate is detector-based and likely misses lighter AI editing.",
            "publication_date": "2026-01-30"
        },
        {
            "series": "Siler / published academic articles",
            "year": 2023,
            "value": "12.0%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/42213755/",
            "notes": "Estimated 12.0% of published articles in 2023 across Elsevier, Frontiers, MDPI, and PLoS exhibited evidence of LLM influence. The study scored 7.3 million full-text journal articles from 2020-2025 using 228 focal words with post-2022 frequency spikes consistent with LLM output. The estimate is a corpus-level lexical inference rather than paper-level ground-truth attribution.",
            "publication_date": "2026-06-02"
        },
        {
            "series": "Stanford / LLM-assisted writing across society",
            "year": 2023,
            "value": "12.7%",
            "source": "https://arxiv.org/abs/2502.09747",
            "notes": "The study-year median across the paper's real-world text domains put LLM-assisted writing at 12.7% in 2023. The paper uses a population-level statistical framework rather than a black-box detector and reports content-share estimates across several domains such as complaints, press releases, and job postings. This gives one balanced study-year value, but it still mixes narrower content sets rather than the internet as a whole.",
            "publication_date": "2025-02-13"
        },
        {
            "series": "Turnitin / student papers with >=80% AI writing",
            "year": 2023,
            "value": "3.3%",
            "source": "https://www.turnitin.com/press/turnitin-ai-detection-feature-reviews-more-than-65-million-papers",
            "notes": "Turnitin reported that 3.3% of submitted student papers in 2023 showed 80% or more text consistent with AI writing. The figure came from more than 65 million papers reviewed after the April 2023 launch of its AI detection feature. This is a direct large-scale prevalence estimate for heavily AI-written student work, but it is thresholded, detector-based, and narrower than broader measures of partial AI assistance.",
            "publication_date": "2023-07-25"
        },
        {
            "series": "Twitter profile images",
            "year": 2023,
            "value": "0.052%",
            "source": "https://arxiv.org/abs/2404.14244",
            "notes": "The study estimated that 0.052% of Twitter profile images in its 2023 corpus were AI-generated. The authors built a multi-stage detection pipeline and applied it to 14,989,385 profile images collected from March 7 to March 15, 2023. This is a direct estimate within a clearly defined image corpus, but it is narrowly focused on profile pictures rather than the broader web.",
            "publication_date": "2024-04-22"
        },
        {
            "series": "Access to Justice in the Age of AI / federal civil complaints",
            "year": 2024,
            "value": "3.5%",
            "source": "https://avshah1.github.io/assets/pdf/papers/pro-se/Pro_Se_Automation.pdf",
            "notes": "The paper estimates that 3.5% of sampled federal civil complaints filed in 2024 contained AI-generated text. It used the Pangram detector on 200 random complaints for the year after removing PACER boilerplate. The RECAP archive is incomplete and may undercount some filings.",
            "publication_date": "2026-05-21"
        },
        {
            "series": "ACL social media platforms",
            "year": 2024,
            "value": "37.03%",
            "source": "https://arxiv.org/abs/2412.18148",
            "notes": "The study-year median across Medium, Quora, and Reddit put AI-generated social-media posts at 37.03% in 2024. The paper trained and selected an AIGT detector, then applied it to a 2.4 million post corpus spanning January 2022 to October 2024. This gives one value for a major social-content dataset, but it remains platform-bound and detector-dependent.",
            "publication_date": "2024-12-24"
        },
        {
            "series": "AI-Assisted Writing Across Medical Journals",
            "year": 2024,
            "value": "12.0%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The study implies a 12.0% median prevalence of AI-generated text across sampled medical-journal abstracts in 2024. It sampled up to 200 abstracts per journal-year and used GPTZero with journal-specific thresholds calibrated to a 1% pre-AI false-positive rate. This row is an approximate median reconstructed from Figure 1 journal slices rather than a published volume-weighted 2024 aggregate.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "arXiv computer science abstracts",
            "year": 2024,
            "value": "17.5%",
            "source": "https://arxiv.org/abs/2404.01268",
            "notes": "The paper reported that 17.5% of arXiv computer science abstracts by February 2024 were LLM-modified. It used a population-level statistical framework across 950,965 papers from arXiv, bioRxiv, and Nature journals published between January 2020 and February 2024. This is a strong direct estimate within a clearly defined scholarly corpus, though it reflects one venue and field rather than the whole internet.",
            "publication_date": "2024-04-01"
        },
        {
            "series": "Balas et al. / ophthalmology manuscripts",
            "year": 2024,
            "value": "11.2%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/41016415/",
            "notes": "This study estimated a mean AI publication score of 11.2% for ophthalmology manuscripts by mid-2024. It used a retrospective bibliographic analysis of ophthalmology manuscripts and computed an AI-derived prevalence score across the corpus. This is a detector-like proxy in one medical specialty and the 2024 point is mid-year rather than a full-year measure.",
            "publication_date": "2025-10-10"
        },
        {
            "series": "Biomedical abstracts / excess vocabulary",
            "year": 2024,
            "value": "13.5%",
            "source": "https://arxiv.org/abs/2406.07016",
            "notes": "The paper's lower-bound estimate put LLM-assisted writing at 13.5% of PubMed biomedical abstracts in 2024. It tracked excess use of LLM-associated style words across more than 15 million abstracts from 2010 to 2024 and attributed the post-ChatGPT jump to AI assistance. This is still more indirect than page-level AI-share estimates and focuses on scholarly abstracts rather than the wider web.",
            "publication_date": "2024-06-11"
        },
        {
            "series": "Brooks et al. / UN country-team press releases",
            "year": 2024,
            "value": "20.0%",
            "source": "https://aclanthology.org/2024.wikinlp-1.12/",
            "notes": "It found 20.0% of UN country-team press releases published in 2024 were flagged as AI-generated. The study collected 8,326 press releases across 60 country teams and scored them with GPTZero at a 0.5 threshold. This is a detector-based lower-bound estimate and translations may inflate flags.",
            "publication_date": "2024-11-05"
        },
        {
            "series": "Bug Slop: Probable AI Bug Reports Are Overwhelming Security Teams",
            "year": 2024,
            "value": "7.0%",
            "source": "https://originality.ai/blog/bug-slop-study",
            "notes": "The study reports that 7.0% of curl security reports submitted in 2024 were identified by curl developers as likely AI slop. It compiles publicly available curl statistics and uses curl’s own report classifications rather than detector scores for this prevalence figure. The measure is a niche software-security corpus and depends on curl’s internal labeling practice.",
            "publication_date": "2026-12-17"
        },
        {
            "series": "Chinese master?s theses",
            "year": 2024,
            "value": "5%",
            "source": "https://gjs.nuist.edu.cn/2025/0912/c2490a289978/pagem.htm",
            "notes": "A Chinese institutional summary reported that AI-generated content reached 5% of master's theses in 2024. The summary described a study of 230,000 theses from 2022 to 2024 using the AIGC-CHECK system and large-model semantic recognition. The original journal article was not readily accessible online, so this row relies on a reputable secondary source rather than a directly retrieved paper.",
            "publication_date": "2025-09-06"
        },
        {
            "series": "Copyleaks / web pages",
            "year": 2024,
            "value": "1.57%",
            "source": "https://copyleaks.com/about-us/media/copyleaks-study-finds-explosive-growth-of-ai-content-on-the-web",
            "notes": "Copyleaks estimated that 1.57% of sampled Common Crawl web pages in 2024 were AI-generated. It said its study analyzed one million pages from the Common Crawl dataset with the company's own detector. This is a genuine web-wide prevalence estimate with a clear sample frame, but it is still detector-based and company-published.",
            "publication_date": "2024-04-30"
        },
        {
            "series": "Evaluating the Prevalence of Artificial Intelligence-Generated Writing in Plastic Surgery Literature",
            "year": 2024,
            "value": "17%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/41954399/",
            "notes": "A 2026 plastic-surgery literature study found that 17% of 2024 articles in 10 major journals crossed its threshold for substantial AI involvement. The authors ran ZeroGPT on 1,627 manuscripts from 2024-2025 and set a 22.5% threshold using 300 pre-ChatGPT papers from 2010-2011. The estimate depends on one commercial detector and covers a narrow medical specialty.",
            "publication_date": "2026-04-09"
        },
        {
            "series": "First Page Sage / social media content by platform median",
            "year": 2024,
            "value": "25.0%",
            "source": "https://firstpagesage.com/seo-blog/ai-content-creation-statistics-report",
            "notes": "The report implies a 25% median AI-generated share across five major social platforms in 2024. It sampled about 1.7 million public posts, normalized cross-platform results, and published a historical 2021-2026 platform table. The 2024 figure is a modeled historical median from five platform slices, not a direct all-social-media census.",
            "publication_date": "2026-10-28"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2024,
            "value": "45.92%",
            "source": "https://docs.google.com/spreadsheets/d/1WamFyVahPDtAPFtvly30BG2QjyA-L1KYkO2UEYGKKcg/edit?gid=0",
            "notes": "Graphite estimated that 45.92% of newly published English web articles in 2024 were AI-generated. It filtered Common Crawl pages by article markup, English language, and publish date, then classified them with Surfer's AI detector using a greater-than-50% threshold. This is one of the closest direct measures in the table, but it only covers newly published English articles and depends on detector performance.",
            "publication_date": "2024-05-07"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2024,
            "value": "5.5%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 5.5% of US STEM PhD dissertations filed in 2024 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The measure is abstract-based and likely understates full-text use, which the authors project would be somewhat higher.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "How Much Is an AI Token Worth? Scaling Laws for Wild AI-Generated Web Text",
            "year": 2024,
            "value": "10.1%",
            "source": "https://arxiv.org/abs/2609.40295",
            "notes": "The paper estimates that 10.1% of FineWeb-filtered web tokens in June 2024 were AI-generated. It sampled 5,000 Common Crawl documents per month and labeled token share with Pangram after FineWeb filtering. The estimate is token-based and detector-based, so it is not directly comparable to page-level web shares.",
            "publication_date": "2026-09-30"
        },
        {
            "series": "ICLR peer reviews",
            "year": 2024,
            "value": "15.8%",
            "source": "https://arxiv.org/abs/2405.02150",
            "notes": "The paper estimated that at least 15.8% of ICLR 2024 peer reviews were AI-assisted. It used GPTZero as a lower-bound detector in a quasi-experimental study of the ICLR review set. This is a direct estimate within a defined scholarly content set, but it is framed as a lower bound and depends on detector performance.",
            "publication_date": "2024-05-03"
        },
        {
            "series": "Large Language Model Authorship in Ophthalmic Publications",
            "year": 2024,
            "value": "14.0%",
            "source": "Large Language Model Authorship in Ophthalmic Publications",
            "notes": "The study reports that 14.0% of screened ophthalmology research articles in 2024 showed likely AI authorship. It used GPTZero outlier thresholds calibrated against a pre-ChatGPT baseline and screened article sections plus supporting word-frequency shifts across a 2020-2025 corpus. The estimate is specialty-specific and detector-dependent rather than a broad web measure.",
            "publication_date": "2026-06-03"
        },
        {
            "series": "Larsen et al. / Does scientific writing converge to U.S. English?",
            "year": 2024,
            "value": "12%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05774-z",
            "notes": "Larsen and coauthors reported that 12% of sampled 2024 Scopus publications from non-English-speaking countries were classified as GenAI-assisted in their titles or abstracts. They flagged publications using field-specific lexical markers whose relative frequency rose sharply after ChatGPT, applying an any-field rule across assigned subject areas. The estimate is a proxy for detectable GenAI traces in titles and abstracts only, not a full-paper prevalence measure.",
            "publication_date": "2026-08-22"
        },
        {
            "series": "LigoSocial / LinkedIn longer posts",
            "year": 2024,
            "value": "54.0%",
            "source": "https://ligosocial.com/research/ai-linkedin-posts",
            "notes": "LigoSocial found a 54.0% study-year median share of longer LinkedIn posts in its tracked author sample that read as AI in 2024. The report scored 106,964 posts of 300+ characters with a calibrated AI judge and we use the study-year median of the reported 2024 half-year values of 49% and 59%. The sample is not all of LinkedIn because it only covers authors who used an AI assistant at some point and the judge has a 20% pre-ChatGPT false-positive floor.",
            "publication_date": "2026-09-25"
        },
        {
            "series": "LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release",
            "year": 2024,
            "value": "9.8%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05805-9",
            "notes": "The study estimated that 9.8% of papers in a multidisciplinary arXiv–Crossref corpus showed signs of LLM-assisted writing in 2024. It trained a supervised classifier on pre-LLM human abstracts and AI-generated rewrites, then applied it to 234,073 papers published from 2019 to 2025. The corpus is arXiv-linked and abstract-based, so it is narrower than all scholarly publishing.",
            "publication_date": "2026-09-11"
        },
        {
            "series": "Made With AI / TikTok disclosed AIGC posts",
            "year": 2024,
            "value": "0.24%",
            "source": "https://doi.org/10.1093/jcr/ucag013",
            "notes": "In a large US TikTok sample from the post-policy period, 0.24% of posts carried an AI-generated-content disclosure. The study counted 2,749 labeled posts in a final dataset of 1,135,817 posts from 8,650 public adult creators. This measures disclosed AI use after TikTok's policy rollout, not all AI-made content.",
            "publication_date": "2026-05-07"
        },
        {
            "series": "McCreery & Naser / engineering abstracts",
            "year": 2024,
            "value": "21.0%",
            "source": "LLM-Assisted writing in engineering is associated with higher citations as evidenced from 1.17 million papers",
            "notes": "The study estimates that 21.0% of engineering abstracts published in 2024 exceeded a pre-LLM 95th-percentile marker threshold across five engineering fields plus computer science benchmark data. It sampled 1.17 million abstracts from 2019 to 2025 and inferred LLM assistance from shifts in a 228-marker lexicon rather than article-level detector labels. This is a statistical proxy for likely LLM assistance in abstracts, not a direct classification of whole papers.",
            "publication_date": "2026-07-24"
        },
        {
            "series": "Most biomedical publications show signs of LLM-assisted writing",
            "year": 2024,
            "value": "52.0%",
            "source": "https://phys.org/news/2026-08-marker-words-sharp-ai-biomedical.html",
            "notes": "Phys.org reports that 52.0% of open-access biomedical papers in PubMed Central showed signs of LLM-assisted writing or editing in 2024. The estimate is based on shifts in 379 LLM-associated marker words across a large corpus of full-text papers. It is an indirect corpus-level signal reported by a secondary source rather than direct proof of author workflow.",
            "publication_date": "2026-08-24"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2024,
            "value": "41.4%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in 2024, 41.4% were flagged as likely AI-written. Originality.ai scanned book-sample text from 665 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2024,
            "value": "1.8%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "1.8% of qualifying English House of Commons turns in 2024 were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / climate change paper abstracts",
            "year": 2024,
            "value": "43.16%",
            "source": "https://originality.ai/blog/ai-climate-change-paper-abstracts",
            "notes": "This study found 43.16% likely AI-generated climate change paper abstracts in 2024. It pulled up to 500 OpenAlex abstracts per year matching 'climate change' and scored 50+ word abstracts with the Originality.ai API. It is keyword-based, limited to sampled abstracts, and relies on a vendor detector rather than disclosure data.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / eBay reviews",
            "year": 2024,
            "value": "2.65%",
            "source": "https://originality.ai/blog/ai-ebay-lazada-reviews",
            "notes": "The study found that 2.65% of eBay reviews in 2024 were likely AI-generated. It analyzed yearly review data from 2018 to 2024 and applied detector-based classification to estimate prevalence. The estimate is platform-specific and the source notes it is near some detector false-positive ranges.",
            "publication_date": "2025-10-17"
        },
        {
            "series": "Originality / Facebook long-form posts",
            "year": 2024,
            "value": "41.18%",
            "source": "https://www.stanventures.com/news/facebook-flooded-with-ai-over-40-of-posts-are-machine-generated-1847/",
            "notes": "A secondary writeup reported that 41.18% of long-form Facebook posts as of November 2024 were likely AI-generated. It summarized an Originality.AI study of 8,885 Facebook posts published from November 2018 to November 2024 and classified as long-form by detector-based rules. This is a useful platform-specific text estimate, but it comes through a secondary article because the original study URL now redirects.",
            "publication_date": "2025-01-30"
        },
        {
            "series": "Originality / Flipkart reviews",
            "year": 2024,
            "value": "19.83%",
            "source": "https://originality.ai/blog/ai-flipkart-reviews",
            "notes": "The study found that 19.83% of Flipkart reviews in 2024 were likely AI-generated. It scanned publicly available Flipkart reviews of at least 50 words through the Originality.ai API and aggregated yearly AI classifications. The estimate is platform-specific and depends on a proprietary detector plus a length filter.",
            "publication_date": "2025-10-18"
        },
        {
            "series": "Originality / Forbes Business Council posts",
            "year": 2024,
            "value": "14.9%",
            "source": "https://originality.ai/blog/ai-forbes-business-council-study",
            "notes": "The study found that 14.9% of Forbes Business Council posts published in 2024 were likely AI-generated. It scanned 3,952 2024 posts with Originality.ai’s detector and counted 587 as likely AI. The estimate is narrow to one contributor network and reflects detector-based classification rather than confirmed disclosure.",
            "publication_date": "2025-12-02"
        },
        {
            "series": "Originality / Glassdoor reviews",
            "year": 2024,
            "value": "29.45%",
            "source": "https://originality.ai/blog/ai-glassdoor-reviews",
            "notes": "This study found 29.45% likely AI-written Glassdoor review 'Pros' text for S&P 500 companies in 2024. It aggregated S&P 500 company reviews and ran Originality.ai on Pros fields longer than 50 words. It measures only one section of employee reviews and depends on a vendor detector.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Originality / Google reviews",
            "year": 2024,
            "value": "19.0%",
            "source": "https://originality.ai/blog/ai-google-reviews-study",
            "notes": "The study found that 19.0% of Google reviews were likely AI-generated by the end of 2024. It applied Originality.ai detection to a review dataset spanning 2019 to 2024 and aggregated yearly rates. This is a detector-based platform estimate and the existing chart already appears to contain only the 2023 point from this source family.",
            "publication_date": "2025-10-15"
        },
        {
            "series": "Originality / lawyer office reviews",
            "year": 2024,
            "value": "26.4%",
            "source": "https://originality.ai/blog/ai-lawyer-office-reviews",
            "notes": "The study estimates 26.4% AI-generated lawyer office reviews in the United States for 2024 among 100-plus-word reviews. It scraped Google Places data for 49 city-state pairs and flagged reviews over a 0.5 Originality.ai score. It covers one review corpus only and depends on a vendor detection model.",
            "publication_date": "2025-11-01"
        },
        {
            "series": "Originality / LinkedIn long-form posts",
            "year": 2024,
            "value": "54%",
            "source": "https://originality.ai/blog/ai-content-published-linkedin",
            "notes": "Originality.AI estimated that 54% of long-form LinkedIn posts in October 2024 were likely AI-generated. It analyzed 8,795 LinkedIn posts of 100 words or more, spanning January 2018 to October 2024, with its own detector. This is a platform-specific detector-based estimate for long posts, not all LinkedIn content.",
            "publication_date": "2025-10-28"
        },
        {
            "series": "Originality / Myntra reviews",
            "year": 2024,
            "value": "5.98%",
            "source": "https://originality.ai/blog/ai-myntra-reviews-study",
            "notes": "The study found that 5.98% of Myntra reviews in 2024 were likely AI-generated. It analyzed Myntra review text with at least 50 words using the Originality.ai API and aggregated the results by year. The estimate is narrow to one shopping app and sits close to some detector false-positive ranges noted by the source.",
            "publication_date": "2025-10-24"
        },
        {
            "series": "Originality / Quora answers",
            "year": 2024,
            "value": "10.94%",
            "source": "https://originality.ai/blog/ai-quora-answers-study",
            "notes": "Originality.AI estimated that 10.94% of English-language Quora answers in 2024 were likely AI-generated. It scraped public Quora answers across multiple topics, kept answers of at least 50 words, and ran them through its detector. This is a direct platform-specific answer estimate, but it depends on scraper coverage and detector performance.",
            "publication_date": "2025-10-23"
        },
        {
            "series": "Originality / Shein reviews",
            "year": 2024,
            "value": "9.93%",
            "source": "https://originality.ai/blog/ai-shein-reviews",
            "notes": "The study found that 9.93% of Shein reviews in 2024 were likely AI-generated. It collected Shein review data in CSV form and ran a detector-based workflow to estimate prevalence. The estimate is specific to one shopping app and relies on proprietary AI scoring.",
            "publication_date": "2025-10-16"
        },
        {
            "series": "Originality / TripAdvisor reviews",
            "year": 2024,
            "value": "10.7%",
            "source": "https://originality.ai/blog/ai-tripadvisor-reviews-study",
            "notes": "The study found that 10.7% of TripAdvisor hotel reviews in 2024 were likely AI-generated. It used Originality.ai to score TripAdvisor reviews from 2019 to 2024 and reported yearly prevalence. The estimate is limited to one travel-review platform and inherits detector uncertainty.",
            "publication_date": "2025-12-16"
        },
        {
            "series": "Originality / US bank reviews",
            "year": 2024,
            "value": "5.1%",
            "source": "https://originality.ai/blog/ai-us-bank-reviews",
            "notes": "The study estimates 5.1% AI-generated customer reviews for United States banks in 2024. It analyzed over 19000 reviews from 47 banks and classified them with Originality.ai. It covers one banking corpus only and uses a vendor detector with very low estimated rates.",
            "publication_date": "2025-10-19"
        },
        {
            "series": "Pangram / global online news articles",
            "year": 2024,
            "value": "6.96%",
            "source": "https://www.pangram.com/blog/one-day-of-ai-news",
            "notes": "Pangram found 6.96% of 857,434 news articles published worldwide on July 1, 2024 were AI-generated. It pulled one day of articles from NewsCatcher and ran Pangram Text on cleaned article text. This is a detector-based one-day snapshot of online news rather than all web content.",
            "publication_date": "2024-08-05"
        },
        {
            "series": "Pangram / Medium recent posts",
            "year": 2024,
            "value": "47%",
            "source": "https://www.wired.com/story/ai-generated-medium-posts-content-moderation/",
            "notes": "WIRED reported that Pangram estimated over 47% of 274,466 recent Medium posts sampled across six weeks were likely AI-generated. Pangram ran detector-based analysis on recent posts, and WIRED also cited a smaller Originality spot check that landed above 40%. This is a secondary route and reflects raw posted content rather than what Medium users were actually shown.",
            "publication_date": "2024-10-28"
        },
        {
            "series": "Pangram / PR Newswire press releases",
            "year": 2024,
            "value": "9.0%",
            "source": "https://www.pangram.com/blog/ai-press-releases",
            "notes": "It estimated 9.0% of PR Newswire press releases contained AI-generated or mixed AI text by August 2024. Pangram rescanned a public PR Newswire corpus with Pangram 4 and stitched it to its newer wire scans. This is a detector-based platform slice rather than a broad web estimate.",
            "publication_date": "2026-09-01"
        },
        {
            "series": "Pixiv artworks",
            "year": 2024,
            "value": "16.2%",
            "source": "https://arxiv.org/abs/2402.18463",
            "notes": "The study estimated that 16.2% of Pixiv artworks in its pooled 2022 to 2024 corpus were AI-generated. It examined 15,203,948 artworks created between January 1, 2022 and January 5, 2024, of which 2,475,485 were tagged as AI-generated. This is a direct estimate within a very large online art platform, but the value is a pooled multi-year platform estimate rather than a single-calendar-year snapshot.",
            "publication_date": "2024-02-28"
        },
        {
            "series": "Princeton / English Wikipedia new pages",
            "year": 2024,
            "value": "5%",
            "source": "https://arxiv.org/abs/2410.08044",
            "notes": "The study estimated that up to 5% of new English Wikipedia pages in August 2024 contained significant AI-generated content. It used GPTZero and Binoculars, calibrated to a 1% false positive rate on pre-GPT-3.5 articles, on a set of 2,909 new pages. This is a direct estimate within one important public knowledge platform, but it is platform-specific and focused on newly created pages.",
            "publication_date": "2024-10-10"
        },
        {
            "series": "Reimers & Waldfogel / Amazon ebook new releases",
            "year": 2024,
            "value": "45%",
            "source": "https://officechai.com/ai/half-the-ebooks-published-on-amazon-are-now-written-by-ai/",
            "notes": "A secondary summary of the NBER books paper reports that AI-detected titles made up 45% of Amazon ebook releases in 2024. It says the researchers ran AI detection on more than 50,000 randomly sampled titles from Amazon new-release data. The exact annual share is coming through a secondary route because the underlying NBER paper was found but not directly accessible here.",
            "publication_date": "2026-06-18"
        },
        {
            "series": "Rise of the Machines: The Prevalence and Disclosure of Artificial Intelligence-Generated Text in High-Impact Orthopaedic Journals",
            "year": 2024,
            "value": "4.8%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/38941622/",
            "notes": "The study found that 4.8% of abstracts published in five high-impact orthopaedic journals in early 2024 contained AI-generated text. It screened 577 abstracts published from 2024-01-01 to 2024-02-19 with an AI detection tool and recorded disclosure status, article type, and origin. The estimate covers abstracts only and a short early-2024 window, so it should be treated as narrow.",
            "publication_date": "2024-06-27"
        },
        {
            "series": "Saner et al. / PubMed medical manuscripts",
            "year": 2024,
            "value": "0.09%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/41710616/",
            "notes": "The study estimated that at least 0.09% of PubMed medical manuscripts in its study window were ChatGPT-generated. It counted papers whose title or abstract contained the marker term 'delve' across 2,193,871 PubMed manuscripts published from December 1, 2022 to May 14, 2024. The estimate is a conservative lower bound and depends on a single lexical marker rather than a full-content attribution model.",
            "publication_date": "2026-01-02"
        },
        {
            "series": "Shen & Wang / ICLR peer reviews",
            "year": 2024,
            "value": "7.32%",
            "source": "https://arxiv.org/abs/2602.00319",
            "notes": "The paper estimated that 7.32% of ICLR 2024 peer reviews were AI-generated. It trained a detector on real and synthetic 2021 ICLR reviews and applied it to 1,818 2024 reviews. The estimate is detector-based and narrower than sentence-level AI-assistance measures.",
            "publication_date": "2026-01-30"
        },
        {
            "series": "Siler / published academic articles",
            "year": 2024,
            "value": "36.0%",
            "source": "Kyle Siler LinkedIn summary of PNAS article 'The diffusion of large language models in published academic articles'",
            "notes": "The PNAS study’s 2024 point implies 36.0% of published articles in its four-publisher corpus showed evidence of LLM influence. The estimate comes via the author’s public summary of a word-frequency time-series analysis that scored articles using 228 focal terms that rose sharply after late 2022. This is a secondary route to one annual point from the underlying study, and it measures lexical evidence of influence rather than fully AI-written papers.",
            "publication_date": "2026-05-29"
        },
        {
            "series": "Stanford / LLM-assisted writing across society",
            "year": 2024,
            "value": "17.7%",
            "source": "https://arxiv.org/abs/2502.09747",
            "notes": "The study-year median across the paper's real-world text domains put LLM-assisted writing at 17.7% in 2024. The paper uses a population-level statistical framework rather than a black-box detector and reports content-share estimates across several domains such as complaints, press releases, and job postings. This gives one balanced study-year value, but it still mixes narrower content sets rather than the internet as a whole.",
            "publication_date": "2025-02-13"
        },
        {
            "series": "Steel et al. / TikTok complete-slice daily posts",
            "year": 2024,
            "value": "0.5%",
            "source": "Just Another Hour on TikTok: ID sampling to obtain a complete slice of TikTok",
            "notes": "The paper reports that at least 0.5% of TikTok posts in its 24-hour slice were marked as AI-generated. It builds a near-complete sample of posts from a day-scale TikTok slice and reads TikTok metadata indicating whether media was tagged by the user or platform as AI-generated. This is a lower bound based on TikTok labeling signals rather than independent detection of unlabeled AI content.",
            "publication_date": "2026-01-01"
        },
        {
            "series": "Tripadvisor / reviews",
            "year": 2024,
            "value": "0.69%",
            "source": "https://tripadvisor.mediaroom.com/2025-03-18-Tripadvisors-2025-Transparency-Report-reveals-strong-review-submissions-and-improved-fraud-detection",
            "notes": "Tripadvisor reported that about 0.69% of 2024 reviews were AI-generated reviews flagged and removed, based on 214,000 out of 31.1 million reviews. The estimate is a recoverable platform-level share from Tripadvisor’s 2025 Transparency Report, which combines automated screening and trust-and-safety review. It covers removed reviews only and may understate the total amount of AI-written review text that was submitted or remained live.",
            "publication_date": "2025-03-18"
        },
        {
            "series": "Turnitin / student papers with >=20% AI writing",
            "year": 2024,
            "value": "11%",
            "source": "https://www.turnitin.com/blog/turnitin-celebrates-one-year-for-ai-writing-detection",
            "notes": "Turnitin reported that 11% of submitted student papers reviewed by April 2024 contained at least 20% AI-written text. The figure came from more than 22 million submissions within roughly 200 million papers reviewed since launch of its AI writing detector. This is a direct large-scale prevalence estimate within student writing submitted through Turnitin, but it uses a proprietary detector and a thresholded definition rather than page-level human review.",
            "publication_date": "2024-04-09"
        },
        {
            "series": "X election images",
            "year": 2024,
            "value": "12%",
            "source": "https://arxiv.org/abs/2502.11248",
            "notes": "The study estimated that 12% of shared images in a large 2024 US presidential election dataset from X were AI-generated. It analyzed a clearly defined election-related image corpus from one major social platform. This is a direct estimate within that image set, but it is visual, political, and platform-specific rather than internet-wide.",
            "publication_date": "2025-02-16"
        },
        {
            "series": "Academic peer reviews",
            "year": 2025,
            "value": "16%",
            "source": "https://arxiv.org/abs/2602.00319",
            "notes": "The midpoint across ICLR and Nature Communications put AI-generated peer reviews at 16% in 2025. The longitudinal peer-review study reported roughly 20% for ICLR and 12% for Nature Communications, and this row uses the midpoint to keep one study-year value. This is a direct estimate within peer-review text, but it still reflects a narrow scholarly corpus rather than the wider internet.",
            "publication_date": "2026-01-30"
        },
        {
            "series": "Access to Justice in the Age of AI / federal civil complaints",
            "year": 2025,
            "value": "10.5%",
            "source": "https://avshah1.github.io/assets/pdf/papers/pro-se/Pro_Se_Automation.pdf",
            "notes": "The paper estimates that 10.5% of sampled federal civil complaints filed in 2025 contained AI-generated text. It used the Pangram detector on 200 random complaints for the year after removing PACER boilerplate. The RECAP archive is incomplete and may undercount some filings.",
            "publication_date": "2026-05-21"
        },
        {
            "series": "Ahrefs / new webpages with AI content",
            "year": 2025,
            "value": "74.2%",
            "source": "https://ahrefs.com/blog/what-percentage-of-new-content-is-ai-generated/",
            "notes": "Ahrefs estimated that 74.2% of 900,000 newly detected English-language web pages in April 2025 contained some AI content. It used the company's own detector on a large sample of newly detected pages. This is relevant to the core question, but it measures pages containing some AI text rather than pages that are mostly AI-generated.",
            "publication_date": "2025-05-19"
        },
        {
            "series": "AI Forensics / TikTok + Instagram top search results",
            "year": 2025,
            "value": "17.3%",
            "source": "https://aiforensics.org/uploads/GenAI%20Report.pdf",
            "notes": "AI Forensics estimated that 17.3% of top search results across TikTok and Instagram in June 2025 contained synthetic AI imagery. It manually annotated 2,100 search results collected in Spain, Germany, and Poland and then built a weighted aggregate from the report's country-level counts. This is a useful direct social-platform estimate, but it is query-based, image-focused, and tied to search results rather than all feed content.",
            "publication_date": "2025-07-31"
        },
        {
            "series": "AI-Assisted Writing Across Medical Journals",
            "year": 2025,
            "value": "36.5%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The study implies a 36.5% median prevalence of AI-generated text across sampled medical-journal abstracts in 2025. It sampled up to 200 abstracts per journal-year and used GPTZero with journal-specific thresholds calibrated to a 1% pre-AI false-positive rate. This row is an approximate median reconstructed from Figure 1 journal slices rather than a published volume-weighted 2025 aggregate.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "Artificial Intelligence-Generated Content in Manuscripts Submitted to Annals of Neurology",
            "year": 2025,
            "value": "25%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/43069559/",
            "notes": "The study found that 25% of Annals of Neurology manuscripts submitted after ChatGPT’s release in 2025 used AI in writing. It screened 300 post-ChatGPT submissions from June 23 to October 31, 2025 with multiple AI detectors and treated 2022 submissions as a pre-ChatGPT control. It is a detector-based single-journal submission sample rather than a broader web or publishing estimate.",
            "publication_date": "2026-11-22"
        },
        {
            "series": "Bug Slop: Probable AI Bug Reports Are Overwhelming Security Teams",
            "year": 2025,
            "value": "20.4%",
            "source": "https://originality.ai/blog/bug-slop-study",
            "notes": "The study reports that 20.4% of curl security reports submitted in 2025 were identified by curl developers as likely AI slop. It compiles publicly available curl statistics and uses curl’s own report classifications rather than detector scores for this prevalence figure. The measure is a niche software-security corpus and depends on curl’s internal labeling practice.",
            "publication_date": "2026-12-17"
        },
        {
            "series": "Deezer / new music uploads",
            "year": 2025,
            "value": "34%",
            "source": "https://newsroom-deezer.com/2025/11/deezer-ipsos-survey-97-of-people-cant-tell-the-difference-between-fully-ai-generated-and-human-made-music-clear-desire-for-transparency-and-fairness-for-artists/",
            "notes": "Deezer reported that 34% of all daily music deliveries to its platform in late 2025 were fully AI-generated tracks. It said its in-house AI-music detection system was identifying roughly 50,000 fully AI-generated uploads per day by the November 2025 update. This is a direct platform-level prevalence estimate, but it is narrowly about one music-streaming service and fully synthetic tracks rather than AI-assisted content more broadly.",
            "publication_date": "2025-11-12"
        },
        {
            "series": "Evolution of Artificial Intelligence Adoption in American Journal of Sports Medicine Abstracts",
            "year": 2025,
            "value": "62.5%",
            "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13554643/",
            "notes": "The paper found that 62.5% of 2025 American Journal of Sports Medicine abstracts exceeded its primary AI-positive threshold. It analyzed 1,885 abstracts from selected years and labeled abstracts AI-positive when their detector score cleared a 3% threshold calibrated on a 2000 baseline. The estimate is narrow to one journal’s abstracts and has a high-baseline detector caveat because even 2020 abstracts scored 34.5% AI-positive under the same rule.",
            "publication_date": "2026-09-08"
        },
        {
            "series": "First Page Sage / social media content by platform median",
            "year": 2025,
            "value": "32.0%",
            "source": "https://firstpagesage.com/seo-blog/ai-content-creation-statistics-report",
            "notes": "The report implies a 32% median AI-generated share across five major social platforms in 2025. It sampled about 1.7 million public posts, normalized cross-platform results, and published a historical 2021-2026 platform table. The 2025 figure is a modeled historical median from five platform slices, not a direct all-social-media census.",
            "publication_date": "2026-10-28"
        },
        {
            "series": "Fortenbach et al. / ophthalmology research articles",
            "year": 2025,
            "value": "25.7%",
            "source": "Large Language Model Authorship in Ophthalmic Publications",
            "notes": "The study reports that 25.7% of sampled ophthalmology research articles in 2025 contained likely AI-generated text. It validated several commercial detectors, selected GPTZero, and then screened full articles and section-level scores against a pre-ChatGPT baseline. This is a specialty-journal sample with detector-based inference, so it is narrower than general medical or scholarly publishing.",
            "publication_date": "2026-06-03"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2025,
            "value": "51.38%",
            "source": "https://docs.google.com/spreadsheets/d/1WamFyVahPDtAPFtvly30BG2QjyA-L1KYkO2UEYGKKcg/edit?gid=0",
            "notes": "Graphite estimated that 51.38% of newly published English web articles through May 2025 were AI-generated. It filtered Common Crawl pages by article markup, English language, and publish date, then classified them with Surfer's AI detector using a greater-than-50% threshold. This is one of the closest direct measures in the table, but it only covers newly published English articles and depends on detector performance.",
            "publication_date": "2024-05-07"
        },
        {
            "series": "Holzwarth et al. / PubMed Central open-access biomedical papers",
            "year": 2025,
            "value": "89%",
            "source": "Most biomedical publications show signs of LLM-assisted writing",
            "notes": "The paper estimates that 89% of open-access biomedical papers in PubMed Central showed signs of LLM-assisted writing by the end of 2025. It uses a validated excess-vocabulary method on full texts to infer LLM usage without relying on a commercial detector. This is a biomedical full-text corpus rather than all scholarly publishing, and the estimate captures signs of assistance rather than fully AI-written papers.",
            "publication_date": "2026-08-11"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2025,
            "value": "19.0%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 19.0% of US STEM PhD dissertations filed in 2025 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The measure is abstract-based and the annual chart rounds the percentage from nearby text.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "How Much Is an AI Token Worth? Scaling Laws for Wild AI-Generated Web Text",
            "year": 2025,
            "value": "16.1%",
            "source": "https://arxiv.org/abs/2609.40295",
            "notes": "The paper estimates that 16.1% of FineWeb-filtered web tokens in June 2025 were AI-generated. It sampled 5,000 Common Crawl documents per month and labeled token share with Pangram after FineWeb filtering. The estimate is token-based and detector-based, so it should be read as a web-text share rather than a webpage share.",
            "publication_date": "2026-09-30"
        },
        {
            "series": "Internet Archive / newly published websites",
            "year": 2025,
            "value": "35%",
            "source": "https://ai-on-the-internet.github.io/",
            "notes": "The study estimated that 35% of newly published websites by mid-2025 were AI-generated or AI-assisted. It used a representative Wayback Machine sample of websites published between 2022 and 2025 and selected Pangram v3 after robustness checks across detectors, text length, HTML versus plain text, model family, version, and language. This is one of the stronger web-wide estimates in the table, though it still relies on detector choice and focuses on newly published websites rather than the entire live web.",
            "publication_date": "2026-04-15"
        },
        {
            "series": "JAMA Network Open medical literature",
            "year": 2025,
            "value": "11.3%",
            "source": "https://arxiv.org/abs/2603.19316",
            "notes": "The March 2025 overall level put significant AI-generated text at 11.3% of JAMA Network Open articles. The study uses Originality.AI on a monthly series covering original investigations, research letters, and invited commentaries from January 2022 through March 2025. This is a narrow but still direct content-share estimate for one medical publishing venue.",
            "publication_date": "2026-03-15"
        },
        {
            "series": "Jones et al. / biomedical science educational videos",
            "year": 2025,
            "value": "5.3%",
            "source": "https://mededu.jmir.org/2025/1/e80084/",
            "notes": "The study found that 5.3% of screened preclinical biochemistry and cell biology videos on YouTube and TikTok were AI-generated slop. Researchers searched both platforms, screened on-topic videos, and manually judged obvious low-quality AI-generated videos in the final corpus. The estimate is explicitly a lower bound because the method was designed to catch only obvious slop.",
            "publication_date": "2025-11-20"
        },
        {
            "series": "Kapwing / new-user YouTube Shorts feed",
            "year": 2025,
            "value": "21.0%",
            "source": "https://www.kapwing.com/blog/ai-slop-report-the-global-rise-of-low-quality-ai-videos/",
            "notes": "Kapwing found that 21.0% of the first 500 Shorts shown to a brand-new YouTube account were AI-generated slop. The report manually classified AI slop and brainrot while cycling through the first 500 videos on a fresh YouTube Shorts feed. The estimate is a platform-specific new-user feed sample rather than all YouTube content.",
            "publication_date": "2025-11-28"
        },
        {
            "series": "Large Language Model Authorship in Ophthalmic Publications",
            "year": 2025,
            "value": "23.7%",
            "source": "https://www.aaojournal.org/article/S0161-6420(26)00385-4/fulltext",
            "notes": "The study found a 23.7% 2025 prevalence across sampled ophthalmic publications, based on 25.7% of research articles and 21.6% of commentary articles showing likely AI authorship. It compared section- and sentence-level detector scores against pre- versus post-ChatGPT baselines and treated outliers above 2 standard deviations as likely AI-influenced. The chart value is the median of two publication-type slices, so it is a study-level summary rather than a direct all-item aggregate.",
            "publication_date": "2026-06-01"
        },
        {
            "series": "LigoSocial / LinkedIn longer posts",
            "year": 2025,
            "value": "56.0%",
            "source": "https://ligosocial.com/research/ai-linkedin-posts",
            "notes": "LigoSocial found a 56.0% study-year median share of longer LinkedIn posts in its tracked author sample that read as AI in 2025. The report scored 106,964 posts of 300+ characters with a calibrated AI judge and we use the study-year median of the reported 2025 half-year values of 58% and 54%. The sample is not all of LinkedIn because it only covers authors who used an AI assistant at some point and the judge has a 20% pre-ChatGPT false-positive floor.",
            "publication_date": "2026-09-25"
        },
        {
            "series": "LLM-assisted writing and citation advantage: evidence from scientific publications before and after ChatGPT release",
            "year": 2025,
            "value": "23.5%",
            "source": "https://link.springer.com/article/10.1007/s11192-026-05805-9",
            "notes": "The study estimated that 23.5% of papers in a multidisciplinary arXiv–Crossref corpus showed signs of LLM-assisted writing in 2025. It trained a supervised classifier on pre-LLM human abstracts and AI-generated rewrites, then applied it to 234,073 papers published from 2019 to 2025. The corpus is arXiv-linked and abstract-based, so it is narrower than all scholarly publishing.",
            "publication_date": "2026-09-11"
        },
        {
            "series": "McCreery & Naser / engineering abstracts",
            "year": 2025,
            "value": "26.6%",
            "source": "LLM-Assisted writing in engineering is associated with higher citations as evidenced from 1.17 million papers",
            "notes": "The study estimates that 26.6% of engineering abstracts in the first half of 2025 exceeded a pre-LLM 95th-percentile marker threshold across five engineering fields plus computer science benchmark data. It sampled 1.17 million abstracts from 2019 to 2025 and inferred LLM assistance from shifts in a 228-marker lexicon rather than article-level detector labels. This is a statistical proxy for likely LLM assistance in abstracts, not a direct classification of whole papers.",
            "publication_date": "2026-07-24"
        },
        {
            "series": "More than half of recent astronomy papers are written with language-model assistance",
            "year": 2025,
            "value": "54.0%",
            "source": "https://arxiv.org/abs/2609.10664",
            "notes": "It estimated that 54.0% of 2025 astro-ph papers carried language-model assistance in their prose. The study modeled marker-word counts in 207,111 full texts and calibrated assisted writing with 392 papers that disclosed model use. The estimate is field-specific and depends on assumptions about the background rate those words would have had without LLMs.",
            "publication_date": "2026-09-09"
        },
        {
            "series": "Originality / AI-related journal abstracts",
            "year": 2025,
            "value": "73%",
            "source": "https://originality.ai/blog/ai-generated-abstracts-in-ai-journals",
            "notes": "This study found 73% likely AI-generated abstracts in AI-related journals in 2025. It pulled up to 500 OpenAlex abstracts per year matching 'artificial intelligence' and classified 50+ word abstracts with the Originality.ai API. It is a keyword-based sample of abstracts from AI-related publications and relies on a vendor detector.",
            "publication_date": "2025-10-10"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2025,
            "value": "64.1%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in 2025, 64.1% were flagged as likely AI-written. Originality.ai scanned book-sample text from 1,338 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Amazon pet-loss books",
            "year": 2025,
            "publication_date": "2026-03-05",
            "value": "66.8%",
            "source": "https://originality.ai/blog/likely-ai-pet-loss-books-study",
            "notes": "Originality.AI found that likely AI-written pet-loss books overtook likely human-written pet-loss books on Amazon in 2025, with 147 likely AI titles versus 73 likely human titles. This row converts those 2025 counts into a 66.8% likely-AI share for the year while keeping the article's broader context that 32% of analyzable 2010-2025 titles contained likely AI content. The estimate is limited to one Amazon book subcategory and depends on available samples and detector performance."
        },
        {
            "series": "Originality / Amazon Success self-help books",
            "year": 2025,
            "publication_date": "2026-01-28",
            "value": "77%",
            "source": "https://originality.ai/blog/likely-ai-success-self-help-book-study",
            "notes": "Originality.AI estimated that 77% of Amazon Success self-help books published from August 31 to November 28, 2025 were likely AI-written. It scanned 844 English paperback titles in the Success subcategory and checked descriptions, author bios, and sample pages with Originality.AI Lite 1.0.2. This is a high-signal platform estimate for one self-publishing niche, but it is not representative of books or the web overall."
        },
        {
            "series": "Originality / Canadian car dealership reviews",
            "year": 2025,
            "publication_date": "2025-12-11",
            "value": "28.6%",
            "source": "https://originality.ai/blog/ai-car-dealership-reviews",
            "notes": "Originality.AI estimated that 28.6% of Canadian car dealership reviews in 2025 were likely AI-written. The study used a Google Maps-based business data API, sampled 100 dealerships across 10 Canadian cities, retained 2,000+ reviews of at least 100 words, and classified them with the Originality.AI API. This is a review-platform estimate for one retail category, not a general web-content measure."
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2025,
            "value": "7.4%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "7.4% of qualifying English House of Commons turns in 2025 were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / climate change paper abstracts",
            "year": 2025,
            "value": "45.83%",
            "source": "https://originality.ai/blog/ai-climate-change-paper-abstracts",
            "notes": "This study found 45.83% likely AI-generated climate change paper abstracts in 2025. It pulled up to 500 OpenAlex abstracts per year matching 'climate change' and scored 50+ word abstracts with the Originality.ai API. It is keyword-based, limited to sampled abstracts, and relies on a vendor detector rather than disclosure data.",
            "publication_date": "2025-10-11"
        },
        {
            "series": "Originality / Congressional Record floor turns",
            "year": 2025,
            "value": "8.4%",
            "source": "https://originality.ai/blog/likely-ai-language-congressional-record",
            "notes": "Originality.ai found 8.4% of eligible English House and Senate floor turns in the 2025 Congressional Record were Likely AI. It scored all 13,338 turns over 100 words with its detector at 15% AI Allowance and counted scores of 50% or higher as Likely AI. This is a detector-based estimate for floor turns only, not all congressional text or all government content.",
            "publication_date": "2026-10-08"
        },
        {
            "series": "Originality / HEA public comments",
            "year": 2025,
            "publication_date": "2026-03-16",
            "value": "30.41%",
            "source": "https://originality.ai/blog/higher-education-act-changes-public-feedback-study",
            "notes": "Originality.AI estimated that 30.41% of public comments on 2025 Higher Education Act student-aid changes were likely AI-generated. The study used a compiled Regulations.gov comment dataset, excluded submissions under 100 words, and scored 707 comments with the Originality.AI detector. This is a narrow public-comment estimate, not a general web measure, but it captures AI use in an official online civic feedback channel."
        },
        {
            "series": "Originality / holiday recipes",
            "year": 2025,
            "publication_date": "2026-01-09",
            "value": "4.1%",
            "source": "https://originality.ai/blog/ai-holiday-recipes-study",
            "notes": "Originality.AI estimated that 4.1% of Christmas and holiday recipe pages in its 2025 holiday-season sample were likely AI-generated. The study collected 636 recipe articles from holiday and Christmas recipe searches, then classified pages with an Originality.AI detector threshold of 0.5 or higher. This is a narrow recipe-search estimate and is useful partly because it shows a low-AI counterexample among online content niches."
        },
        {
            "series": "Originality / Home Depot and Lowe's reviews",
            "year": 2025,
            "publication_date": "2025-11-12",
            "value": "4.6%",
            "source": "https://originality.ai/blog/ai-home-depot-lowes-reviews",
            "notes": "Originality.AI estimated that 4.6% of 2025 Trustpilot reviews for Home Depot and Lowe's were likely AI-generated. The study examined public customer feedback for the two home-improvement retailers from 2018 to 2025 and classified reviews with its detector. This is a useful low-AI counterexample inside retail reviews, but it covers two brands on one review platform."
        },
        {
            "series": "Originality / house cleaning reviews",
            "year": 2025,
            "publication_date": "2025-12-11",
            "value": "21.3%",
            "source": "https://originality.ai/blog/ai-house-cleaning-reviews",
            "notes": "Originality.AI estimated that 21.3% of US house-cleaning service reviews in 2025 were likely AI-generated. It sampled 100 businesses across 10 major US cities, retained 700+ reviews of at least 100 words after cleaning, and scored them with the Originality.AI API. This is a local-services review estimate, useful as a narrow consumer-feedback signal rather than as a broad web average."
        },
        {
            "series": "Originality / lawn care and landscaping reviews",
            "year": 2025,
            "publication_date": "2025-12-11",
            "value": "16.4%",
            "source": "https://originality.ai/blog/ai-lawn-care-landscaping-reviews",
            "notes": "Originality.AI estimated that 16.4% of US lawn-care and landscaping reviews in 2025 were likely AI-generated. It sampled 100 businesses across 10 major US cities, kept 700+ reviews of at least 100 words, and classified reviews with the Originality.AI API. This is a narrow local-services review slice, and the article notes that earlier years in the dataset had fewer available reviews."
        },
        {
            "series": "Originality / lawyer office reviews",
            "year": 2025,
            "value": "34.4%",
            "source": "https://originality.ai/blog/ai-lawyer-office-reviews",
            "notes": "The study estimates 34.4% AI-generated lawyer office reviews in the United States for 2025 among 100-plus-word reviews. It scraped Google Places data for 49 city-state pairs and flagged reviews over a 0.5 Originality.ai score. It covers one review corpus only and depends on a vendor detection model.",
            "publication_date": "2025-11-01"
        },
        {
            "series": "Originality / LinkedIn long-form posts",
            "year": 2025,
            "value": "53.7%",
            "source": "https://originality.ai/blog/linkedin-ai-study-engagement",
            "notes": "Originality.AI estimated that 53.7% of long-form LinkedIn posts in its 2025 sample were likely AI-generated. It analyzed 3,368 posts from 99 influential profiles published from January to November 2025 and classified them with its detector. This is a detector-based estimate for a curated set of influential voices, not for all LinkedIn posts.",
            "publication_date": "2026-01-22"
        },
        {
            "series": "Originality / luxury hotel reviews",
            "year": 2025,
            "publication_date": "2026-01-26",
            "value": "20%",
            "source": "https://originality.ai/blog/ai-luxury-hotel-reviews",
            "notes": "Originality.AI reported that more than 20% of 2025 luxury hotel reviews in its sample were likely AI-generated. It analyzed reviews for 4- and 5-star luxury hotels across 10 major US cities using a Google Maps-powered local business API and the Originality.AI detector. This row uses 20% as a conservative floor because the article states over 20% rather than publishing a more exact 2025 value in text."
        },
        {
            "series": "Originality / neuroscience abstracts",
            "year": 2025,
            "publication_date": "2025-11-12",
            "value": "46.4%",
            "source": "https://originality.ai/blog/ai-neuroscience-abstracts",
            "notes": "Originality.AI estimated that 46.4% of neuroscience journal abstracts in 2025 were likely AI-generated. It retrieved abstracts from OpenAlex by year, collected up to 500 non-empty abstracts per year, reconstructed the abstract text, and scanned abstracts of at least 50 words with the Originality.AI detector. This is a detector-based academic-abstract estimate and should be read as AI-writing signal in one research field, not as proof that the papers themselves were AI-written."
        },
        {
            "series": "Originality / Reddit posts",
            "year": 2025,
            "value": "14.7%",
            "source": "https://originality.ai/blog/ai-reddit-posts-study",
            "notes": "Originality.AI estimated that 14.7% of Reddit posts in its 2025 sample were likely AI-generated. It collected posts using 50 unrelated search nouns, kept posts with at least 50 words, and ended with 497 posts after filtering. This is a direct forum-level estimate, but the sample is modest and detector-based.",
            "publication_date": "2025-12-11"
        },
        {
            "series": "Originality / Threads posts",
            "year": 2025,
            "value": "62.5%",
            "source": "https://originality.ai/blog/social-media-tracker-september",
            "notes": "Claim: Originality.ai reports that likely AI content averaged 62.5% of sampled Threads posts in 2025. Method: The tracker analyzes random English-language Threads post samples and flags posts as likely AI when they appear more likely than not to be at least 15% AI-generated. Caveat: This is a detector-based estimate from sampled written posts on one platform and not a measure of all Threads content or all modalities.",
            "publication_date": "2026-10-25"
        },
        {
            "series": "Originality / Trustpilot Temu reviews",
            "year": 2025,
            "publication_date": "2026-01-09",
            "value": "10.90%",
            "source": "https://originality.ai/blog/ai-temu-reviews",
            "notes": "Originality.AI estimated that 10.90% of Trustpilot reviews about Temu in 2025 were likely AI-generated. The study tracked Temu review text on Trustpilot from 2022 to 2025 and reported a year-by-year increase from 0.75% in 2022 to 10.90% in 2025. This is a direct review-platform estimate, but it covers reviews about one company on one third-party review site."
        },
        {
            "series": "Pangram / American newspapers",
            "year": 2025,
            "value": "9%",
            "source": "https://arxiv.org/abs/2510.18774",
            "notes": "Pangram estimated that 9% of newly published articles from roughly 1,500 American newspapers in summer 2025 were partially or fully AI-generated. It audited 186,000 articles and this row keeps the overall article estimate rather than the narrower opinion-piece split. This is a useful newspaper-sector estimate, but it still covers one media slice rather than the wider web.",
            "publication_date": "2025-10-21"
        },
        {
            "series": "Pangram / PR Newswire press releases",
            "year": 2025,
            "value": "22.0%",
            "source": "https://www.pangram.com/blog/ai-press-releases",
            "notes": "It estimated 22.0% of PR Newswire press releases contained AI-generated or mixed AI text by July 2025. Pangram rescanned a public PR Newswire corpus with Pangram 4 and stitched it to its newer wire scans. This is a detector-based platform slice rather than a broad web estimate.",
            "publication_date": "2026-09-01"
        },
        {
            "series": "Plastic surgery literature",
            "year": 2025,
            "publication_date": "2026-04-09",
            "value": "29%",
            "source": "https://doi.org/10.1097/PRS.0000000000013114",
            "notes": "A 2026 Plastic and Reconstructive Surgery study reported that 29% of 2025 articles in 10 major plastic-surgery journals exceeded its threshold for substantial AI involvement. The authors reviewed 1,627 manuscripts published from January 2024 through May 2025 and used ZeroGPT, with the substantial-involvement threshold calibrated on 300 pre-ChatGPT manuscripts. This is a specialized academic-literature estimate, and detector thresholds may capture AI-assisted editing as well as fuller AI drafting."
        },
        {
            "series": "Robbes et al. / GitHub projects with coding-agent adoption (2025)",
            "year": 2025,
            "value": "19.2%",
            "source": "https://arxiv.org/abs/2601.18341",
            "notes": "Robbes and coauthors estimated that 15.85% to 22.60% of sampled GitHub projects in the first half of 2025 showed coding-agent adoption, which converts to a 19.2% midpoint row value. They analyzed 129,134 GitHub projects and identified adoption through explicit repository traces such as agent-authored commits, pull requests, and agent configuration files. The figure is a conservative project-level range for coding agents rather than a direct measure of all code lines or all GitHub content.",
            "publication_date": "2026-01-26"
        },
        {
            "series": "Russell et al. / American newspapers",
            "year": 2025,
            "value": "9.0%",
            "source": "https://aclanthology.org/2026.acl-long.663/",
            "notes": "It found 9.0% of 186,000 newly published American newspaper articles in summer 2025 were partially or fully AI-generated. The authors audited the corpus with Pangram and reported a platform-wide prevalence estimate. This is US newspaper text only and covers a bounded 2025 sampling window.",
            "publication_date": "2026-07-01"
        },
        {
            "series": "Scale over Preference / Chinese video-sharing Local Life channel",
            "year": 2025,
            "value": "30%",
            "source": "arXiv preprint 'Scale over Preference: The Impact of AI-Generated Content on Online Content Ecology'",
            "notes": "The study reports that AI-generated videos made up about 30% of total uploads in the Local Life channel of a leading Chinese video-sharing platform by mid-2025. It analyzes platform data from June 2024 to May 2025 and describes AIGC prevalence using platform-side records of creators' use of the platform's proprietary AIGC tool. The estimate covers one named channel on one unnamed platform, so it is a strong but narrow platform-specific video row rather than a general web estimate.",
            "publication_date": "2026-04-02"
        },
        {
            "series": "Siler / published academic articles",
            "year": 2025,
            "value": "57.0%",
            "source": "https://pubmed.ncbi.nlm.nih.gov/42213755/",
            "notes": "Estimated 57.0% of published articles in 2025 across Elsevier, Frontiers, MDPI, and PLoS exhibited evidence of LLM influence. The study scored 7.3 million full-text journal articles from 2020-2025 using 228 focal words with post-2022 frequency spikes consistent with LLM output. The estimate is a corpus-level lexical inference rather than paper-level ground-truth attribution.",
            "publication_date": "2026-06-02"
        },
        {
            "series": "SIMODS / Facebook AI-generated mis/disinformation",
            "year": 2025,
            "value": "7%",
            "source": "https://science.feedback.org/second-measurement-mis-disinformation-major-platforms-europe/",
            "notes": "Science Feedback estimated that 7% of Facebook mis/disinformation posts in its October 2025 SIMODS sample contained AI-generated images or video. It used exposure-weighted samples of public-interest mis/disinformation posts collected across four EU countries in the second SIMODS measurement. This is a narrow but useful prevalence estimate for misleading content, not for Facebook posts overall.",
            "publication_date": "2026-03-19"
        },
        {
            "series": "SIMODS / Instagram AI-generated mis/disinformation",
            "year": 2025,
            "value": "2.6%",
            "source": "https://science.feedback.org/second-measurement-mis-disinformation-major-platforms-europe/",
            "notes": "Science Feedback estimated that 2.6% of Instagram mis/disinformation posts in its October 2025 SIMODS sample contained AI-generated images or video. It used exposure-weighted samples of public-interest mis/disinformation posts collected across four EU countries in the second SIMODS measurement. This is a narrow platform-specific estimate for misleading content rather than Instagram content overall.",
            "publication_date": "2026-03-19"
        },
        {
            "series": "SIMODS / TikTok AI-generated mis/disinformation",
            "year": 2025,
            "value": "24%",
            "source": "Science Feedback / SIMODS second measurement",
            "notes": "SIMODS found that 24% of TikTok mis/disinformation posts in its October 2025 European platform sample contained AI-generated elements. It used exposure-weighted samples of public-interest content annotated by professional fact-checkers and added a new wave-two indicator for AI-generated images or video. The figure is event- and topic-bounded because the denominator is only mis/disinformation posts in the sampled public-interest corpus, not all TikTok content.",
            "publication_date": "2026-03-19"
        },
        {
            "series": "SIMODS / X/Twitter AI-generated mis/disinformation",
            "year": 2025,
            "value": "4.4%",
            "source": "https://science.feedback.org/second-measurement-mis-disinformation-major-platforms-europe/",
            "notes": "Science Feedback estimated that 4.4% of X/Twitter mis/disinformation posts in its October 2025 SIMODS sample contained AI-generated images or video. It used exposure-weighted samples of public-interest mis/disinformation posts collected across four EU countries in the second SIMODS measurement. This is a narrow X-specific estimate for misleading content, not for the full platform.",
            "publication_date": "2026-03-19"
        },
        {
            "series": "Spennemann / active web pages",
            "year": 2025,
            "value": "35%",
            "source": "https://arxiv.org/abs/2504.08755",
            "notes": "The paper's midpoint estimate put AI-generated text at 35% of active web pages in 2025. It inferred AI presence from the frequency of keywords associated with ChatGPT-style writing rather than direct page-by-page labeling. This is unusually close to the core question, but it relies on a heuristic marker method rather than direct classification.",
            "publication_date": "2025-03-29"
        },
        {
            "series": "Totally Human Media / Steam games with disclosed GenAI use",
            "year": 2025,
            "value": "20.0%",
            "source": "https://www.totallyhuman.io/blog/the-surprising-new-number-of-genai-games-on-steam",
            "notes": "Totally Human Media reported that a little under 20% of games released on Steam in 2025 disclosed generative AI use. It used Steam API data and Steam's disclosure field to count titles that self-reported GenAI usage. This is a lower bound on disclosed AI use in games on one storefront, not a direct detection-based measure of all game content.",
            "publication_date": "2025-07-13"
        },
        {
            "series": "Who wrote this? Evaluating the reliability of AI detection tools in higher education",
            "year": 2025,
            "value": "45.5%",
            "source": "https://link.springer.com/article/10.1007/s40979-026-00226-w",
            "notes": "The paper reports that 45.5% of 1,163 master’s theses from one faculty in 2024-2025 were flagged as containing AI-generated content. It used Pangram after a controlled detector evaluation and then scanned all theses submitted in that faculty during the academic year. The estimate comes from one faculty and the authors stress that detector flags in the real-world corpus are not confirmed ground truth.",
            "publication_date": "2026-06-27"
        },
        {
            "series": "Yelp / contributed reviews",
            "year": 2025,
            "value": "2.3%",
            "source": "https://www.yelp-press.com/press-releases/press-release-details/2026/Yelp-Releases-2025-Trust--Safety-Report/default.aspx",
            "notes": "Yelp said about 2.3% of reviews contributed in 2025 were suspected AI-generated reviews filtered by its systems, based on nearly 500,000 out of about 22 million submissions. The estimate is a recoverable platform-level share from Yelp’s 2025 Trust & Safety Report, which describes automated detection of reviews exhibiting AI-generated characteristics. It is a removed-content measure rather than a direct estimate of all AI-written reviews that remained visible.",
            "publication_date": "2026-02-25"
        },
        {
            "series": "Access to Justice in the Age of AI / federal civil complaints",
            "year": 2026,
            "value": "18.0%",
            "source": "https://avshah1.github.io/assets/pdf/papers/pro-se/Pro_Se_Automation.pdf",
            "notes": "The paper estimates that 18.0% of sampled federal civil complaints filed in early 2026 contained AI-generated text. It used the Pangram detector on 200 random complaints for the year after removing PACER boilerplate. The 2026 sample is early and the RECAP archive is incomplete.",
            "publication_date": "2026-05-21"
        },
        {
            "series": "AI-Assisted Writing Across Medical Journals / publication-volume-weighted",
            "year": 2026,
            "value": "66.7%",
            "source": "https://www.medrxiv.org/content/10.64898/2026.10.24.26366055v1",
            "notes": "The preprint estimates that 66.7% of sampled abstracts across 12 general medical journals showed signs of AI-generated text in 2026 through August 8. It scored 15,268 abstracts with GPTZero using journal-specific thresholds calibrated to a 1% false-positive rate in 2020-2021 and then publication-volume weighted the journals. It covers abstracts rather than full papers and relies on detector thresholds that may not generalize cleanly across journals.",
            "publication_date": "2026-10-26"
        },
        {
            "series": "AI-Generated Instagram Posts: A Comparison of Reach",
            "year": 2026,
            "value": "0.98%",
            "source": "https://www.fanpagekarma.com/insights/ai-generated-instagram-posts-study/",
            "notes": "Fanpage Karma found that 0.98% of 1,122,309 Instagram posts published from October 19 to November 15, 2026 carried an AI label. It measured only posts that explicitly displayed Instagram’s AI-generated label in a large platform crawl. This is a lower bound on AI-made content because unlabeled AI-assisted or mislabeled posts are excluded by design.",
            "publication_date": "2026-12-03"
        },
        {
            "series": "AntiSlop / category-balanced web pages",
            "year": 2026,
            "value": "23%",
            "source": "https://antislop.online/research/state-of-slop-2026",
            "notes": "AntiSlop estimated that 23% of its category-balanced sample of web pages in March 2026 were AI-heavy. It sampled 2,000 pages, with 200 pages in each of 10 content categories, and classified them with AntiSlop's own detector using a greater-than-60% AI threshold. This is a rare early-2026 web estimate, but it is category-balanced rather than representative of the whole open web and depends on detector-based labeling.",
            "publication_date": "2026-03-21"
        },
        {
            "series": "Apple Music / new uploads",
            "year": 2026,
            "publication_date": "2026-04-27",
            "value": "33.3%",
            "source": "https://www.techradar.com/audio/apple-music/every-label-in-the-world-is-delivering-ai-apple-music-executive-says-over-a-third-of-uploads-are-100-percent-ai-as-it-clamps-down-on-ai-fraud",
            "notes": "Apple Music's VP Oliver Schusser said more than a third of tracks delivered to the platform today are 100% AI. This row uses 33.3% as a conservative floor for that 2026 upload-intake claim, based on trade-press reporting of a Billboard interview rather than a public audited dataset. It is a platform-specific music-upload signal, and it does not mean one-third of listening or the whole Apple Music catalog is AI."
        },
        {
            "series": "Bug Slop: Probable AI Bug Reports Are Overwhelming Security Teams",
            "year": 2026,
            "value": "2.4%",
            "source": "https://originality.ai/blog/bug-slop-study",
            "notes": "The study reports that 2.4% of partial-2026 curl security reports were identified by curl developers as likely AI slop. It compiles publicly available curl statistics and uses curl’s own report classifications rather than detector scores for this prevalence figure. The 2026 figure is partial-year and the exact cutoff date was not specified.",
            "publication_date": "2026-12-17"
        },
        {
            "series": "Chakrabarty et al. / Amazon self-published genre-fiction ebooks",
            "year": 2026,
            "value": "20.0%",
            "source": "https://arxiv.org/abs/2607.20349",
            "notes": "The paper finds that books with substantial AI text made up 20.0% of a 14,419-title sample of self-published Amazon genre-fiction ebooks released from 2023 to March 2026. The authors applied full-text Pangram detection to complete books and grouped titles by whether more than 25% of detected windows were AI-written. The corpus is an active-selling Amazon genre-fiction sample rather than all books or the wider internet.",
            "publication_date": "2026-07-22"
        },
        {
            "series": "Deezer / new music uploads",
            "year": 2026,
            "value": "44%",
            "source": "https://newsroom-deezer.com/2026/04/ai-generated-tracks-represent-44-of-new-uploaded-music/",
            "notes": "Deezer reported that 44% of all daily music uploads to its platform in April 2026 were fully AI-generated tracks. It said its in-house AI-music detection system was identifying nearly 75,000 fully AI-generated uploads per day by the April 2026 update. This is a direct platform-level prevalence estimate, but it is narrowly about one music-streaming service and fully synthetic tracks rather than the web at large.",
            "publication_date": "2026-04-21"
        },
        {
            "series": "First Page Sage / social media content by platform",
            "year": 2026,
            "value": "38%",
            "source": "https://firstpagesage.com/seo-blog/ai-content-creation-statistics-report/",
            "notes": "First Page Sage estimated that 38% of sampled Facebook public posts in 2026 were at least partially AI-generated. The report says it sampled roughly 1.2 million public social posts in January-June 2026 and classified content where a model wrote the first draft or a substantial share of the wording. The writeup is an in-house analyst report with limited technical detail and cross-platform normalization, so it should be treated as a narrow platform estimate.",
            "publication_date": "2026-08-05"
        },
        {
            "series": "Game Slop: 68% of Games on Steam, in Oct. 2026, Had Likely AI Descriptions",
            "year": 2026,
            "value": "68.0%",
            "source": "https://originality.ai/blog/game-slop-study",
            "notes": "The study finds that 68.0% of eligible English-language Steam game descriptions for October 2026 releases were likely AI-written. It scanned 3,485 descriptions of at least 100 words with Originality.ai 5.0 and compared them with prior months and years. It measures current store-page copy rather than historical snapshots, so some older descriptions may have been edited after release.",
            "publication_date": "2026-11-30"
        },
        {
            "series": "Graphite / ChatGPT cited reference URLs",
            "year": 2026,
            "value": "42.7%",
            "source": "https://graphite.io/five-percent/ai-search-collapse",
            "notes": "Graphite reports that 42.7% of unique URLs cited by ChatGPT for its prompt set in early June 2026 were predicted to be AI-generated. It collected reference URLs for 1,019 information-seeking prompts and classified unique cited URLs with GPTZero, also reporting 38.9% for the January 2026 collection. This is a detector-based estimate for ChatGPT-cited references rather than for the whole web or for all search results.",
            "publication_date": "2026-06-11"
        },
        {
            "series": "Graphite / Common Crawl new web articles",
            "year": 2026,
            "value": "49.94%",
            "source": "https://graphite.io/five-percent/ai-now-writes-as-many-online-articles-as-humans-do",
            "notes": "Graphite estimated that 49.94% of English-language online articles and listicles published in 2026-Q1 were primarily AI-generated in its Common Crawl sample. It randomly sampled 55.4k English URLs with article schema from 2020 to March 2026 and averaged three detector-based quarterly estimates from Pangram, Copyleaks, and GPTZero. This is detector-based and limited to English article-style web pages rather than the full internet.",
            "publication_date": "2026-05-15"
        },
        {
            "series": "Graphite / Google organic search results",
            "year": 2026,
            "value": "12.0%",
            "source": "https://graphite.io/five-percent/ai-content-and-search",
            "notes": "Graphite found that 12.0% of article-like pages in the top 20 Google organic results had more than 50% AI content, while 3.0% were purely AI-generated. It sampled 2,200 keywords, kept 20,280 filtered article or listicle URLs from the top 20 results, and applied paragraph-level Originality.ai thresholds. The estimate excludes many page types and relies on one detector and Graphite’s filtering choices.",
            "publication_date": "2026-04-16"
        },
        {
            "series": "How heavily are PhD students offloading their scientific writing to AI? Evidence from US STEM PhD dissertations",
            "year": 2026,
            "value": "29.5%",
            "source": "https://www.dpgross.com/in-progress/PHDAI_20261020.pdf",
            "notes": "The paper estimates that 29.5% of US STEM PhD dissertations filed in 2026 contained AI writing. It uses Pangram to classify dissertation abstracts in a near-census of US STEM PhD graduates from 2019 to 2026. The 2026 sample only includes dissertations filed through May 2026, so it is a partial-year estimate.",
            "publication_date": "2026-10-20"
        },
        {
            "series": "How Much Is an AI Token Worth? Scaling Laws for Wild AI-Generated Web Text",
            "year": 2026,
            "value": "27.5%",
            "source": "https://arxiv.org/abs/2609.40295",
            "notes": "The paper estimates that 27.5% of FineWeb-filtered web tokens in June 2026 were AI-generated. It sampled 5,000 Common Crawl documents per month and labeled token share with Pangram after FineWeb filtering, with the paper also noting a rise to 31.1% by August 2026. The estimate is token-based and detector-based, and FineWeb filtering may favor some AI-heavy formats.",
            "publication_date": "2026-09-30"
        },
        {
            "series": "Kapwing / TikTok new-user feed (2026)",
            "year": 2026,
            "value": "59.0%",
            "source": "https://www.kapwing.com/resources/the-tiktok-ai-slop-report/",
            "notes": "Kapwing found that 59.0% of the first 500 videos shown to a brand-new TikTok account were AI slop on the For You feed in May 2026. The study manually reviewed the first 500 feed videos and separately hand-coded 10,742 videos across 20 TikTok categories using visible AI-generated visual, script, and voiceover cues. The estimate is platform-specific and uses Kapwing’s manual slop definition rather than a validated platform-wide detector.",
            "publication_date": "2026-06-09"
        },
        {
            "series": "LigoSocial / LinkedIn longer posts",
            "year": 2026,
            "value": "38.0%",
            "source": "https://ligosocial.com/research/ai-linkedin-posts",
            "notes": "LigoSocial found a 38.0% study-year median share of longer LinkedIn posts in its tracked author sample that read as AI in 2026. The report scored 106,964 posts of 300+ characters with a calibrated AI judge and we use the study-year median of the reported 2026 half-year values of 45% and 31%. The 2026 estimate is especially tentative because the second half-year value only reflects posts through September 2026 and the sample is not all of LinkedIn.",
            "publication_date": "2026-09-25"
        },
        {
            "series": "Likely AI Writing Found In 19 of 21 Australian News Grant Recipients",
            "year": 2026,
            "value": "39.6%",
            "source": "https://originality.ai/blog/ai-writing-australian-news-grants",
            "notes": "The study finds that 39.6% of sampled November 2026 articles from 21 Australian grant-recipient news organizations were likely AI-written. It took up to 20 public English-language articles per recipient, screened out ineligible items, and classified 351 articles with Originality.ai Standard 5.0. The corpus is small and highly specific to one grant-recipient set rather than Australian news broadly.",
            "publication_date": "2026-12-11"
        },
        {
            "series": "More than half of recent astronomy papers are written with language-model assistance",
            "year": 2026,
            "value": "87.0%",
            "source": "https://arxiv.org/abs/2609.10664",
            "notes": "It estimated that 87.0% of astro-ph papers in the first half of 2026 carried language-model assistance in their prose. The study modeled marker-word counts in 207,111 full texts and calibrated assisted writing with 392 papers that disclosed model use. The estimate is field-specific and reflects mid-2026 rather than a full calendar year.",
            "publication_date": "2026-09-09"
        },
        {
            "series": "Originality / Amazon health books",
            "year": 2026,
            "value": "65.4%",
            "source": "https://originality.ai/blog/amazon-health-books-study",
            "notes": "Among sampled Amazon health bestsellers published in January-February 2026, 65.4% were flagged as likely AI-written. Originality.ai scanned book-sample text from 211 titles in a February 2026 snapshot of 4,984 bestselling health-related books. This is detector-based and limited to an early-2026 slice of sampled bestseller titles rather than all Amazon books.",
            "publication_date": "2026-11-16"
        },
        {
            "series": "Originality / Amazon religious books",
            "year": 2026,
            "value": "63%",
            "source": "https://originality.ai/blog/religious-books-on-amazon-study",
            "notes": "Among 2,034 newly published Amazon religion and spirituality books, 63% were flagged as likely AI-written. Originality.ai scraped eligible 2026 releases across 14 religious subcategories and scored book descriptions, bios, and especially sample text with its detector. This is detector-based and limited to English-language Amazon releases meeting the study's screening rules.",
            "publication_date": "2026-08-19"
        },
        {
            "series": "Originality / Brown Brothers Media articles",
            "year": 2026,
            "value": "100.0%",
            "source": "https://originality.ai/blog/publisher-embraces-ai-case-study",
            "notes": "Originality.ai found 100.0% of 328 tested September 2026 articles across 18 Brown Brothers Media sites were Likely AI. It recovered article records from BBM properties and ran a September article sample through its detector using 15% AI Allowance settings. This is a very narrow publisher-specific sample from an AI-detection vendor that commissioned and ran the study.",
            "publication_date": "2026-10-07"
        },
        {
            "series": "Originality / Canadian Parliament Hansard",
            "year": 2026,
            "value": "8.6%",
            "source": "https://originality.ai/blog/likely-ai-parliament-mp-comments",
            "notes": "8.6% of qualifying English House of Commons turns in 2026 through June were flagged as likely AI-written. Originality.ai scanned the Hansard record, excluded French turns and sub-100-word turns, and marked texts above a 50% AI-likelihood threshold as Likely AI. This is a detector-based estimate for parliamentary speech records rather than the broader social web.",
            "publication_date": "2026-10-05"
        },
        {
            "series": "Originality / Congressional Record floor turns",
            "year": 2026,
            "value": "12.2%",
            "source": "https://originality.ai/blog/likely-ai-language-congressional-record",
            "notes": "Originality.ai found 12.2% of eligible English House and Senate floor turns in the 2026 year-to-date Congressional Record were Likely AI. It scored all 8,050 turns over 100 words through August 17, 2026 with its detector at 15% AI Allowance and counted scores of 50% or higher as Likely AI. This is a detector-based partial-year estimate for floor turns only, not a full-year or all-content congressional measure.",
            "publication_date": "2026-10-08"
        },
        {
            "series": "Originality / Dead Internet Tracker",
            "year": 2026,
            "value": "45.6%",
            "source": "https://originality.ai/blog/dead-internet-tracker-august",
            "notes": "45.6% of sampled English-language CC-NEWS articles published in August 2026 were likely at least 15% AI-generated. Originality.ai scored 2,000 randomly sampled Common Crawl articles and counted texts above a 50% confidence threshold at its 15% AI-allowance setting. This is a detector-based estimate for English editorial pages only, not all web pages or other modalities.",
            "publication_date": "2026-10-01"
        },
        {
            "series": "Originality / LinkedIn AI Content Study",
            "year": 2026,
            "value": "81.2%",
            "source": "https://originality.ai/blog/ai-content-published-linkedin",
            "notes": "Originality.ai found that 81.2% of 5,000 sampled public LinkedIn posts of at least 100 words in July 2026 were likely AI-written. It reused the firm’s continuing nine-topic search design and classified posts with its detector using a 15% AI allowance threshold. The sample covers searchable long-form public posts rather than all LinkedIn content or users’ feeds, so it is a narrow platform-specific estimate.",
            "publication_date": "2026-07-30"
        },
        {
            "series": "Originality / Pinterest hiking guides",
            "year": 2026,
            "value": "8%",
            "source": "https://originality.ai/blog/likely-ai-us-hiking-guides-pinterest",
            "notes": "Originality.AI estimated that 8% of Pinterest-surfaced hiking guides published so far in 2026 were likely AI-generated. It analyzed 1,000 hiking-guide URLs surfaced by Pinterest searches across 40 US national park and trail keywords and then broke the results out by publication year. This is a query-based Pinterest travel subset, not a platform-wide prevalence estimate, and the 2026 figure is early-year only.",
            "publication_date": "2026-04-25"
        },
        {
            "series": "Originality / Pinterest medical diet recipes",
            "year": 2026,
            "value": "32.4%",
            "source": "https://originality.ai/blog/likely-ai-medical-diet-recipes-on-pinterest",
            "notes": "Originality.AI estimated that 32.4% of Pinterest medical-diet recipe URLs in its April 2026 sample were likely AI-generated. It collected 1,109 recipe URLs across five medically sensitive diet-search lanes and scored them with its detector. This is a narrow but important platform estimate for health-related recipe content, not for Pinterest overall.",
            "publication_date": "2026-04-19"
        },
        {
            "series": "Originality / Social Media AI Tracker / LinkedIn",
            "year": 2026,
            "value": "75.6%",
            "source": "https://originality.ai/blog/social-media-tracker-august",
            "notes": "75.6% of sampled long-form English-language LinkedIn posts in August 2026 were likely at least 15% AI-generated. Originality.ai analyzed 119 randomly selected posts and flagged texts as Likely AI at its 15% AI-allowance setting. This is a detector-based sample of visible long-form English posts, not all LinkedIn content.",
            "publication_date": "2026-10-01"
        },
        {
            "series": "Originality / Threads posts",
            "year": 2026,
            "value": "62.1%",
            "source": "https://originality.ai/blog/social-media-tracker-september",
            "notes": "Claim: Originality.ai reports that likely AI content averaged 62.1% of sampled Threads posts in 2026 through September. Method: The tracker analyzes random English-language Threads post samples and flags posts as likely AI when they appear more likely than not to be at least 15% AI-generated. Caveat: This is year-to-date through September and covers sampled written posts rather than all Threads content.",
            "publication_date": "2026-10-25"
        },
        {
            "series": "Pangram / Amazon front-page product reviews",
            "year": 2026,
            "value": "3.0%",
            "source": "https://www.pangram.com/blog/ai-amazon-reviews",
            "notes": "Pangram found 3.0% of 30,000 front-page reviews across 500 Amazon best-selling products were AI-generated. It scraped first-page reviews and scored them with Pangram's detector while recording star ratings and Verified Purchase status. This is a detector-based sample of prominent reviews on Amazon best-sellers, not all Amazon reviews.",
            "publication_date": "2026-05-04"
        },
        {
            "series": "Pangram / ICLR peer reviews",
            "year": 2026,
            "value": "21%",
            "source": "https://www.pangram.com/blog/pangram-predicts-21-of-iclr-reviews-are-ai-generated",
            "notes": "Pangram found that 21% of ICLR 2026 peer reviews, or 15,899 reviews, were fully AI-generated. It ran its detector on all roughly 70,000 public ICLR reviews and reported a 2022 negative-control error check with no fully-AI versus fully-human confusions. This is a conference-review corpus rather than the open web, and the estimate depends on a proprietary detector.",
            "publication_date": "2025-11-18"
        },
        {
            "series": "Pangram / PR Newswire press releases",
            "year": 2026,
            "value": "44.0%",
            "source": "https://www.pangram.com/blog/ai-press-releases",
            "notes": "It estimated 44.0% of PR Newswire press releases contained AI-generated or mixed AI text by July 2026. Pangram scanned 178,672 English PR Newswire releases and classified them with Pangram 4. This is a detector-based platform slice and the source also reports a nearby June 2026 peak of 48%.",
            "publication_date": "2026-09-01"
        },
        {
            "series": "Pangram / scanned social-feed posts",
            "year": 2026,
            "value": "13.8%",
            "source": "Pangram Labs blog post 'AI in Your Feed'",
            "notes": "Pangram found that 13.8% of scanned social-feed posts over 50 words were AI-generated across LinkedIn, Medium, Substack, X, and Reddit in spring 2026. It used opt-in Chrome-extension browsing data covering 1,002,627 posts and classified each post with Pangram 3.3. The sample reflects what extension users saw in-feed rather than a platform-representative universe of all posts.",
            "publication_date": "2026-07-09"
        },
        {
            "series": "Pew Research Center / How Much of the Internet Is Written With AI?",
            "year": 2026,
            "value": "10%",
            "source": "https://www.pewresearch.org/data-labs/2026/08/20/how-much-of-the-internet-is-written-with-ai/",
            "notes": "Pew found that 10% of English-language webpages in a July 2026 snapshot showed significant signs of AI authorship, with the share rising to 35% among pages published after ChatGPT’s November 30, 2022 launch. It sampled nearly 490,000 Common Crawl pages from 2021-2026 and scored page text with Open Pangram for likely AI writing or substantial AI editing. The estimate is detector-based and the broader 10% snapshot mixes old and new pages, so it is not a clean measure of only newly created content.",
            "publication_date": "2026-08-20"
        },
        {
            "series": "Postdom / TikTok small-business posts labeled as AI",
            "year": 2026,
            "value": "3.0%",
            "source": "https://postdom.com/research/ai-content-index",
            "notes": "At least 3.0% of recent TikTok posts from sampled small-business accounts were labeled as AI in October 2026. Postdom counted platform or creator AI labels on 260 of 8,633 posts from 300 accounts in 10 business types. This is a lower bound because labels capture disclosed or detected AI rather than all AI use.",
            "publication_date": "2026-10-11"
        },
        {
            "series": "Revid / TikTok tracked-index sample",
            "year": 2026,
            "value": "8.2%",
            "source": "https://www.revid.ai/case-studies/ai-generated-tiktok-share",
            "notes": "Revid estimates that 8.2% of sampled 2026 TikToks in its tracked public index were AI-generated. It randomly sampled 3,964 indexed TikToks from January to November 2026 and had Gemini 3.8 Flash classify each video’s visual origin. The estimate is not platform-wide because Revid’s index follows tracked hashtags and keywords and only inspects the first 20 to 40 seconds.",
            "publication_date": "2026-11-23"
        },
        {
            "series": "Robbes et al. / new GitHub projects with coding-agent adoption (2026)",
            "year": 2026,
            "value": "71.83%",
            "source": "https://www.themoonlight.io/es/review/agentic-very-much-adoption-of-coding-agent-in-new-github-projects",
            "notes": "A detailed secondary summary of Robbes and coauthors’ June 2026 preprint reports that 71.83% of sampled new GitHub projects showed detectable coding-agent adoption. The summary describes a conservative repository-level estimate built from GitHub API sampling plus file-, pull-request-, and commit-based heuristics on projects created after late August 2025. This row currently relies on a secondary route because the public arXiv abstract confirms the study but does not expose the exact percentage in the accessible abstract text.",
            "publication_date": "2026-06-05"
        },
        {
            "series": "Social Media AI Tracker Report: July 2026",
            "year": 2026,
            "value": "62.8%",
            "source": "https://originality.ai/blog/social-media-tracker-july",
            "notes": "Originality.ai reports that 62.8% of sampled long-form English X posts from January to July 2026 were likely at least 15% AI-generated. It analyzed 1,143 posts of 100 words or more with its detector and thresholded posts as Likely AI when confidence exceeded 50%. The sample is limited to long-form English text and relies on a proprietary detector and threshold choice.",
            "publication_date": "2026-10-01"
        },
        {
            "series": "The uneven rise of AI-generated web content",
            "year": 2026,
            "value": "23.6%",
            "source": "https://arxiv.org/abs/2610.36631",
            "notes": "It estimated that 23.6% of crawlable webpages in an August 2026 snapshot contained AI-generated or AI-edited text. The study sampled 5.1 million pages from 2019 to 2026 and combined multiple detectors in a Bayesian measurement-error model with poststratification. It covers crawlable pages rather than the whole internet and counts both fully generated and AI-edited text.",
            "publication_date": "2026-10-27"
        },
        {
            "series": "Tidal / new music uploads",
            "year": 2026,
            "value": "43%",
            "source": "https://www.musicbusinessworldwide.com/tidal-bans-fully-ai-generated-music-from-its-platform/",
            "notes": "Claim: Tidal said wholly AI-generated tracks were 43% of tracks delivered to the service over the prior 90 days in November 2026. Method: The figure was reported by Tidal using platform detection for wholly AI-generated music as part of its ban announcement. Caveat: The estimate comes through secondary reporting and covers recent incoming uploads, not listening share or the full catalog.",
            "publication_date": "2026-11-24"
        },
        {
            "series": "Totally Human Media / Steam game library with GenAI disclosures",
            "year": 2026,
            "value": "7%",
            "source": "https://www.totallyhuman.io/blog/the-surprising-new-number-of-genai-games-on-steam",
            "notes": "The post found that 7% of the total Steam library in July 2026 disclosed GenAI usage, or 7,818 of 114,126 titles. It used Steam API data and counted store-page disclosures required by Valve. This is a disclosed lower bound for AI-assisted games, not a detector-based estimate of undisclosed use.",
            "publication_date": "2026-07-13"
        },
        {
            "series": "Turkish online news articles",
            "year": 2026,
            "publication_date": "2026-02-13",
            "value": "2.5%",
            "source": "https://arxiv.org/abs/2602.13504",
            "notes": "A 2026 arXiv preprint estimated that 2.5% of January 2026 news articles across three Turkish online media outlets were rewritten or revised by LLMs. The author fine-tuned a Turkish BERT classifier on 3,600 labeled articles, then applied it to 300 randomly selected articles per year from each outlet for 2023 through 2026. This is a primary academic estimate with a clear news corpus, but it covers three Turkish outlets and uses model predictions rather than human labels for the external-year estimates."
        }
    ]
};
