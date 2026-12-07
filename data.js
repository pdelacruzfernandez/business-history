/* ============================================================
   Business History — site content
   Everything on the site is rendered from this file.
   Leave a field as "" if you don't have it yet; the page handles it.
   Articles are NOT listed here: the site points readers to
   Taylor & Francis for the latest articles.
   ============================================================ */
window.BH_DATA = {
  journal: {
    name: "Business History",
    tagline: "How businesses, organizations and their environment develop over time, and how this shapes organizations today.",
    founded: 1958,
    publisher: "Taylor & Francis (Routledge)",
    issnPrint: "0007-6791",
    issnOnline: "1743-7938",
    // Official publisher pages (the site links out to these; they stay the official record)
    links: {
      journal: "https://www.tandfonline.com/journals/fbsh20",
      latest: "https://www.tandfonline.com/action/showAxaArticles?journalCode=fbsh20",
      about: "https://www.tandfonline.com/journals/fbsh20/about-this-journal",
      instructions: "https://www.tandfonline.com/action/authorSubmission?show=instructions&journalCode=fbsh20",
      specialIssues: "https://www.tandfonline.com/journals/fbsh20/special-issues",
      perspectivesEditorial: "https://doi.org/10.1080/00076791.2017.1254935",
      contributionEditorial: "https://doi.org/10.1080/00076791.2024.2362360",
      bookReviewGuidelines: "https://files.taylorandfrancis.com/fbsh-book-review-guideline.pdf",
      peerReviewEditorial: "https://doi.org/10.1080/00076791.2024.2325610",
      board: "https://www.tandfonline.com/action/journalInformation?show=editorialBoard&journalCode=fbsh20",
      // Journal style sheet (crib sheet) PDF for authors. Paste its link here, or upload the PDF to the repository and put its file name, e.g. "style-sheet.pdf"
      styleSheet: "",
      siEditorial: "https://doi.org/10.1080/00076791.2015.1060961",
      citationEditorial: "https://doi.org/10.1080/00076791.2017.1386762"
    },
    // Figures as shown on the publisher's page; update when they change
    stats: [
      { value: "1958", label: "First published" },
      { value: "25%", label: "Acceptance rate" },
      { value: "34 days", label: "Acceptance to online publication" },
      { value: "Grade 4", label: "CABS Academic Journal Guide 2024" }
    ],
    contactEmail: "managingeditor [at] businesshistory.info"
  },

  /* group: "Editors-in-Chief", "Associate Editors", "Managing Editor", "Social Media Editor"
     bio: plain text, shown in a drop-down. links: [{ text: "LinkedIn", url: "https://..." }] */
  editors: [
    { name: "Christina Lubinski", group: "Editors-in-Chief", affiliation: "Copenhagen Business School", country: "Denmark",
      bio: "Christina Lubinski is a professor at Copenhagen Business School, Department of Business Humanities and Law. Her research focuses on historical perspectives on entrepreneurship and rethinking entrepreneurship in and for society. She recently published on the “moral turn” in Business History.",
      links: [ { text: "LinkedIn", url: "https://www.linkedin.com/in/clubinski/" } ] },
    { name: "Niall G MacKenzie", group: "Editors-in-Chief", affiliation: "University of Strathclyde", country: "UK",
      bio: "Niall G MacKenzie is a professor and Head of the Hunter Centre for Entrepreneurship, Strategy and Innovation at the University of Strathclyde Business School. His research focuses on business history, entrepreneurship and innovation, Scotch whisky, and regional development. Typically all at once.",
      links: [ { text: "LinkedIn", url: "https://www.linkedin.com/in/niall-mackenzie-70632a25/" } ] },
    { name: "Adoración Alvaro-Moya", group: "Associate Editors", affiliation: "CUNEF", country: "Spain", bio: "", links: [] },
    { name: "Chris Colvin", group: "Associate Editors", affiliation: "Queen's University Belfast", country: "UK",
      bio: "Chris Colvin is Reader in Economic History at Queen’s Business School, Queen’s University Belfast. His research is across the fields of business, economic and financial history. Among other things, he is currently exploring how changes in patent law shaped innovative firms’ access to finance in the past.",
      links: [ { text: "LinkedIn", url: "https://www.linkedin.com/in/chriscolvin/" } ] },
    { name: "Abe de Jong", group: "Associate Editors", affiliation: "University of Antwerp, Belgium, and Monash University, Australia", country: "",
      bio: "Abe de Jong is Professor of Accounting at the University of Antwerp (Belgium) and Professor of Finance at Monash University (Australia). His research is mainly in business and financial history.",
      links: [ { text: "LinkedIn", url: "https://www.linkedin.com/in/abe-de-jong-3850185/" } ] },
    { name: "Susanna Fellman", group: "Associate Editors", affiliation: "University of Gothenburg", country: "Sweden", bio: "Susanna Fellman is Professor of Business History at the School of Business, Economics and Law, University of Gothenburg, Sweden. Her research interests are cartels and competition policy in a historical perspective, business historians and the archive, and the Nordic model(s) of capitalism.", links: [] },
    { name: "Valeria Giacomin", group: "Associate Editors", affiliation: "Bocconi University, Milan", country: "Italy",
      bio: "Valeria Giacomin is Assistant Professor of Business and Economic History at the Department of Social and Political Sciences at Bocconi University, Milan. Her work focuses on global agribusiness, spatial dynamics of global capitalism, and entrepreneurial history. She currently also serves as trustee of the Business History Conference.",
      links: [ { text: "Website", url: "https://www.valeriagiacomin.com/home" }, { text: "LinkedIn", url: "https://www.linkedin.com/in/valeria-giacomin-98760527/" } ] },
    { name: "Ian Jones", group: "Associate Editors", role: "Book Reviews Editor", affiliation: "University of Sheffield", country: "UK",
      bio: "Ian Jones is Lecturer in Strategy at the University of Sheffield, UK. His research interests include British banking, uses of the past, corporate archives, organisational memory, corporate philanthropy, the history of the wrestling industry, and the history of the British video games industry.",
      links: [ { text: "LinkedIn", url: "https://www.linkedin.com/in/ian-jones-aa8a9b8a/" } ] },
    { name: "Adam Nix", group: "Associate Editors", affiliation: "University of Birmingham", country: "UK", bio: "Adam Nix is an Associate Professor of Responsible Business at Birmingham Business School. His work focuses on organisations and their relationship with political and market environments, and he has also published extensively on the use of digital archives and sources. Adam was previously the book reviews editor at Business History.", links: [] },
    { name: "Kevin D. Tennent", group: "Associate Editors", affiliation: "University of York", country: "UK", bio: "Kevin D. Tennent is Reader in Management at the School for Business and Society, University of York. His research focuses on aspects of governance in business history as well as the application of archival methods to teaching and research in the management field. Connect on", links: [{ text: "LinkedIn", url: "https://www.linkedin.com/in/kevin-d-tennent-16712316/" }] },
    { name: "Heidi Tworek", group: "Associate Editors", affiliation: "University of British Columbia", country: "Canada", bio: "Heidi Tworek is Canada Research Chair and Professor of History and Public Policy at the University of British Columbia, Vancouver, where she directs the Centre for the Study of Democratic Institutions. Connect on ", links: [] },
    { name: "Sean H. Vanatta", group: "Associate Editors", affiliation: "University of Glasgow", country: "UK", bio: "", links: [] },
    { name: "Nicholas Wong", group: "Associate Editors", affiliation: "Northumbria University", country: "UK", bio: "", links: [] },
    { name: "Rosie Nix", group: "Managing Editor", affiliation: "", country: "", email: "managingeditor [at] businesshistory.info",
      bio: "Rosie Nix has been managing editor of Business History since 2024, overseeing the peer-review process, copy-editing manuscripts and liaising with publishers. Alongside her editorial role, she also provides editorial consultancy to academic writers and institutions.",
      links: [] },
    { name: "Paula de la Cruz-Fernández", group: "Social Media Editor", affiliation: "Freelance Consultant", country: "",
      bio: "Paula de la Cruz-Fernández is a historian of business and gender. She writes for academic and general public publications, consults on research outreach and history projects, and manages digital projects.",
      links: [ { text: "LinkedIn", url: "https://www.linkedin.com/in/paula-de-la-cruz-fern%C3%A1ndez-phd/" } ] }
  ],

  /* Aims and scope. Written from the journal's published aims and scope;
     replace the paragraphs with the official wording if the editors prefer. */
  aims: {
    title: "Research on how organizations and their environment change over time",
    paragraphs: [
      "Business History is an international journal about how businesses, organizations and their environment develop over time, and how that history shapes organizations today. It publishes interdisciplinary articles that bring new insight into the past activities of organizations and their major stakeholders.",
      "The journal continues to widen and deepen its international scope. It particularly welcomes research on regions, periods and topics that business historians have studied less.",
      "Every article needs to make a clear contribution to business history as a field. Explain in the introduction what kind of contribution your paper makes, and to which debates."
    ],
    contributions: [
      { title: "Empirical", text: "Presenting new historical sources: archival, visual or material sources, or oral history." },
      { title: "Historiographic", text: "Engaging with research controversies in business history, building new conceptual frameworks for understanding past business and organizational activity, or challenging frameworks that have shaped how we understand the past." },
      { title: "Theoretical", text: "Using historical research, with the past as an empirical setting, to contribute to social science and organization theory." }
    ],
    fitNote: "The editors-in-chief read every submission first and decline papers that do not fit the journal's objectives or have formal shortcomings. Check these points before you submit.",
    fit: [
      "The paper is about the past of businesses, organizations or their environment, not mainly about the present.",
      "It states which of the three contributions it makes and to which debates in business history.",
      "It speaks to an interdisciplinary readership of historians and organization scholars, not only to specialists in one country or industry.",
      "It recognises the current body of business history literature, including work published in Business History, and builds on it.",
      "It is based on rigorous research with clearly identified sources.",
      "It follows the journal's referencing style and guidelines, and is anonymized for review."
    ]
  },

  // The kinds of content the journal publishes.
  publications: [
    { type: "Research articles", icon: "doc",
      description: "Peer-reviewed original research on how firms, organizations and markets have developed over time." },
    { type: "Review articles", icon: "layers",
      description: "Syntheses of a topic or research area through a business-historical lens, plus reflective, methodological and opinion pieces." },
    { type: "Comments", icon: "chat",
      description: "Shorter pieces that respond to published work or open a debate on a question for the field." },
    { type: "Special issues", icon: "star",
      description: "Themed issues led by guest editors, built from an open call for papers." },
    { type: "Book reviews", icon: "book",
      description: "Reviews of new books in business history and related fields." },
    { type: "Collections", icon: "people",
      description: "Curated sets of articles from the journal brought together around a theme." }
  ],

  // Editorial process, in order
  process: [
    { title: "Submission", text: "Manuscripts are submitted online through the journal's ScholarOne submission system, reached from the Taylor & Francis journal page, following the Taylor & Francis instructions for authors." },
    { title: "Editors-in-chief assessment", text: "The editors-in-chief read every incoming paper. They may decline it at this stage if it does not fit the journal's objectives or has formal shortcomings." },
    { title: "Double-anonymous peer review", text: "Papers that pass the first assessment are assigned to an associate editor, who invites at least two expert reviewers. Authors and reviewers do not know each other's identities. Reviewers assess the contribution, the strength of the argument and any errors, and check for bias, ethical issues and conflicts of interest." },
    { title: "Decision and revision", text: "The editors decide on the basis of the reviews and their own reading. The decision letter sets out the main concerns in order of importance and a way forward. Typical revision periods are about three months for a major revision and one month for a minor revision; a paper rejected with an invitation to resubmit can come back within about a year. Revised versions usually go to the same reviewers. In your response letter, answer every comment." },
    { title: "Shared reviews", text: "Reviews and the decision letter are shared with the authors and with all the reviewers, so reviewers can see how their peers assessed the paper." },
    { title: "Further rounds of revision", text: "There is no set number of rounds of revision a paper receives, and it may be recommended for acceptance or rejection at any point. Once it satisfies both the reviewers and the editors, it can proceed towards publication." },
    { title: "Publication", text: "Accepted articles appear online first and are later assigned to an issue. Authors can choose to publish open access (the journal is hybrid, in the Taylor & Francis Open Select program)." }
  ],


  /* Guidelines by type of contribution. Each opens as a panel.
     intro = opening paragraph; sections = [{ h: heading, p: [paragraphs], list: [bullets] }];
     links: { key: a key from journal.links or a full URL, text } */
  guidelines: [
    {
      type: "Research articles",
      intro: "Business History publishes original research on how businesses, organizations and their environment have developed over time, and how this shapes organizations today. We welcome work from any period, region or method, and particularly encourage research on under-studied regions, periods and topics. Articles should be based on rigorous research, usually with primary sources, and should speak to debates that matter to business historians and to scholars of organizations.",
      sections: [
        { h: "Before you submit", list: [
          "Your manuscript must be original and must not be under consideration by another journal. If an earlier version has been published or is under review elsewhere, say so when you submit.",
          "Read the aims and scope and ask yourself what the article contributes to business history as a field. Papers that do not fit the journal's objectives are declined at the first stage.",
          "Articles are typically 8,000–10,000 words, including abstract, tables, references and figure or table captions. If appropriate, supplementary material can be included as a separate file."
        ]},
        { h: "Preparing the manuscript", list: [
          "Review is double-anonymous, so remove your name, affiliation, acknowledgements and any self-identifying references from the manuscript file. Put them on a separate title page.",
          "Write for an interdisciplinary readership: many of our authors and readers work in business and management schools as well as in history and economic history departments.",
          "Follow the referencing rules below from the first submission; manuscripts that are not in the journal's style may be returned before review."
        ]},
        { h: "Referencing, including archival sources", p: [
          "Since 2019 Business History has used an in-text author–date system, a version of APA style, in place of endnotes. Cite the author and year in brackets in the text, and give full details in one complete, alphabetised reference list at the end. That single list includes all primary, secondary and archival sources: archival sources are not listed separately."
        ], list: [
          "Standard citation: (Seebohm, 1960).",
          "Undated source: (Wathen, n.d.).",
          "No identifiable author: use the organization, e.g. (World Bank, 1975).",
          "Several documents from the same archive in the same year: add letters, e.g. (World Bank Archive, 1975a, 1975b).",
          "Business records whose author and date are uncertain: use the title and approximate date, e.g. (The History of Farnsworth, 1948–1952).",
          "Archival sources: give readers enough information to find the document, and be consistent. Where you can, name the author of the letter or memo, put the archive where a publisher would go, and include the call number. Example: Seebohm, F. (1960). Diaries, ‘Visit to Nigeria’. Barclays Group Archive (hereafter BGA) 277/3."
        ]},
        { h: "Open access", p: [
          "Business History is a hybrid journal. Authors can publish open access through the Taylor & Francis Open Select program; many institutions and funders cover the article publishing charge."
        ]}
      ],
      links: [ { key: "styleSheet", text: "Journal style sheet (PDF)" }, { key: "instructions", text: "Taylor & Francis author instructions" }, { key: "citationEditorial", text: "Editorial on the referencing style" } ]
    },
    {
      type: "Review articles",
      intro: "Review articles give a synthesis of a topic or research area through the lens of business history: they review what has been published, analyse it and set out where the field could go. The editors also welcome opinion pieces and reflective or methodological contributions in this category.",
      sections: [
        { h: "Start with a proposal", p: [
          "Because a review article is a large piece of work, the journal considers a proposal first. The editors assess the proposal and, if it is suitable, invite you to submit the full article.",
          "If you would like to propose a review article, please email managingeditor [at] businesshistory.info. We will then be in touch to discuss next steps."
        ], list: [
          "Explain the topic and why a synthesis or reflection is needed now.",
          "Outline the body of literature you will cover and the argument you will make.",
          "Say how the article will contribute to business history and to neighbouring fields."
        ]},
        { h: "Review of the full article", p: [
          "Invited review articles go through the journal's normal peer review and follow the same formatting and referencing rules as research articles."
        ]}
      ],
      links: [ { key: "contributionEditorial", text: "2024 editorial on contributions to the journal" } ]
    },
    {
      type: "Comments",
      intro: "Comments are short pieces that respond to an editorial or article published in Business History, or that take part in a debate the journal has opened. In 2024, for example, the journal published commentaries from editors of other journals alongside its editorial on peer review.",
      sections: [
        { h: "Proposing a comment", list: [
          "Many comments are invited by the editors. If you would like to respond to something published in the journal, write to the editors-in-chief before you draft it, with a short outline of your argument.",
          "The editors agree the scope and length with you. A comment on a published article may be shared with its authors, who can be invited to reply.",
          "Comments follow the journal's referencing style."
        ]}
      ],
      links: []
    },
    {
      type: "Book reviews",
      intro: "Book reviews are an important part of the journal, which publishes around twenty to thirty a year. We review historical work on markets, business and work: monographs and edited volumes, including books from outside business history when they engage with its debates. Books that are mainly about the present day, or only loosely connected to business history, are not suitable.",
      sections: [
        { h: "Which books", list: [
          "Books should have been published within the last year.",
          "We mainly review books written in English. Proposals for books in other languages are welcome if the reviewer reads both languages well; please include a short summary of the book in English.",
          "Reviews are usually 1,000–1,500 words. Review essays that discuss several related books are also possible."
        ]},
        { h: "Suggesting a book (authors and publishers)", p: [
          "Send the title and some information about the book, such as a web page or catalogue entry, to the Managing Editor. You can also suggest possible reviewers. If the book is suitable, it joins the list of books for review and a review is commissioned. Please do not send review copies unless we ask for them: unsolicited copies may not be reviewed."
        ]},
        { h: "Reviewing for the journal", list: [
          "Reviewers are usually scholars who have published on the book's subject. Doctoral and other research students can propose books that are close to their dissertation topic.",
          "To propose a review, explain how your expertise and research relate to the book. Reviews are commissioned by invitation or by proposal; completed reviews that were not agreed in advance with the Book Reviews Editor are not considered.",
          "Once a reviewer is confirmed, we ask the publisher to send a copy in the reviewer's preferred format, print or electronic.",
          "Reviewers normally have three months to read the book and submit the review. Commissioning a review does not guarantee publication.",
          "Reviews are published online first and later appear in the book reviews section of an issue."
        ]},
        { h: "Contact", p: [
          "Book Reviews Editor: Ian Jones (University of Sheffield). Suggestions and queries can also go to the Managing Editor at managingeditor [at] businesshistory.info."
        ]}
      ],
      links: [ { key: "bookReviewGuidelines", text: "Book review guidelines (PDF)" } ]
    },
    {
      type: "Special issue proposals",
      intro: "Special issues are very important to the journal: they open up new areas of research and are often widely read. The process is competitive. The editors consider proposals once a year, and only those received by 1 September are assessed. Guest editors hear the decision shortly after, and the journal expects to approve one or two special issues a year. Prospective guest editors are welcome to contact the editors-in-chief before submitting.",
      sections: [
        { h: "What the proposal must include", list: [
          "Topic and relevance: why the theme fits the journal, what it adds to business history, and why business historians would be interested.",
          "A literature synthesis of one to two pages: the current debates, the gaps, and how the special issue will address them, with references.",
          "A plan for attracting articles. This must include an open call for papers; you can add invited contributions from workshops or conference sessions, as long as the process is inclusive.",
          "Confirmation that all articles, including the introduction, are original and not under review elsewhere. Guest editors may not publish research articles in their own special issue.",
          "Confirmation that every article will be submitted and peer reviewed through the journal's ScholarOne system.",
          "A timetable: call for papers or workshop dates, submission deadline, expected end of review, and a suggested publication date. The editorial team decides the final publication date.",
          "Details of the guest editors: names, affiliations, addresses and emails, short biographies, two or three relevant recent publications, and why the team is motivated and able to deliver the issue, including any editorial experience."
        ]},
        { h: "Submission and decisions", p: [
          "Send the proposal to the Managing Editor at managingeditor [at] businesshistory.info. Rejected proposals can be resubmitted only if the editors invite it, after substantial revision.",
          "There is no guarantee that an approved special issue will be published: that depends on enough high-quality articles coming through peer review. Guest editors introduce the issue with an essay that reviews the relevant literature and presents the articles."
        ]}
      ],
      links: [ { key: "specialIssues", text: "Special issues at Taylor & Francis" }, { key: "siEditorial", text: "Editorial on special issues" } ]
    },
    {
      type: "Promoting your article",
      intro: "The journal shares new articles on LinkedIn and Bluesky, in the Business History Network group on Facebook, and on community blogs and newsletters. Posts with something from the authors themselves (a comment, an image, a short video) reach many more readers, so the Social Media Editor works with authors when an article is published.",
      sections: [
        { h: "What you can send us", list: [
          "A visual abstract or one striking image from your research, with a two-line summary in plain language.",
          "A short quote about why the research matters, or a one-minute video.",
          "Your LinkedIn and Bluesky handles, and those of your co-authors and institutions, so we can tag you."
        ]},
        { h: "Other ways to extend your reach", list: [
          "Tell us if you are presenting the article at a conference: we can share a flier and post about the session. Please tag Business History and send photos.",
          "Consider adding your findings, with a citation to the article, to relevant Wikipedia pages.",
          "If your article fits a theme, it may be included in one of the journal's Collections; let us know if you have a suggestion.",
          "Use #bizhis when you post about your work."
        ]}
      ],
      links: []
    }
  ],

  /* Announcements, newest first. tag: "Call for papers", "Call for proposals", "News"...
     status (optional): "open", "in progress", "closed". dates (optional): key milestones. */
  announcements: [
    {
      tag: "Call for applications",
      title: "Crafting Business History: An Emerging Scholars Initiative",
      posted: "2026-12",
      status: "Open",
      text: "The editorial team supports early-career scholars writing their first article for Business History, with editorial mentoring, peer learning and structured feedback. Open to scholars who completed their PhD in the last five years and doctoral candidates expecting to finish within two years, who have not yet published in Business History. Stipends are available on application. Questions: Ian Jones (University of Sheffield).",
      dates: [
        { label: "Applications close", date: "1 Mar 2027, noon CET" },
        { label: "Participants selected", date: "12 Mar 2027" },
        { label: "Workshop", date: "Aug 2027" },
        { label: "Full papers due", date: "31 Dec 2027" }
      ],
      url: "https://craft-history-application-portal.lovable.app/"
    },
    {
      tag: "Call for papers",
      title: "Indigenous entrepreneurship under colonialism and beyond: institutional negotiation, exclusion and resilience",
      posted: "2026-06",
      status: "In progress – no longer accepting submissions",
      text: "Special issue on Indigenous entrepreneurship, with paper-development workshops at Newcastle Business School, Northumbria University.",
      dates: [
        { label: "Abstracts (800–1,000 words)", date: "1 Oct 2026" },
        { label: "Decisions on abstracts", date: "1 Nov 2026" },
        { label: "Full papers", date: "1 May 2027" }
      ],
      url: "https://callforpapers.taylorandfrancis.com/special_issues/indigenous-entrepreneurship-under-colonialism-and-beyond/"
    },
    {
      tag: "Call for papers",
      title: "Business and cities in the global economy",
      posted: "2026",
      status: "Closed",
      text: "Special issue placing cities at the centre of global business history. Guest editors: Valeria Giacomin, Youssef Cassis, Jan Logemann and Chinmay Tumbe.",
      dates: [
        { label: "Abstracts", date: "Apr 2026" },
        { label: "Full papers via the submission portal", date: "Nov 2026" },
        { label: "Workshop at the BHC annual meeting", date: "Mar 2027" },
        { label: "Final revised papers", date: "Sep 2027" }
      ],
      url: "https://think.taylorandfrancis.com/special_issues/business-cities-in-global-economy/"
    },
    {
      tag: "Call for proposals",
      title: "Special issue proposals: next deadline 1 September 2027",
      posted: "",
      status: "open",
      text: "The editors assess special issue proposals once a year. See the guidelines for what a proposal must include.",
      dates: [],
      url: "#guidelines"
    },
  ],

  // Social accounts. Leave url "" until confirmed; the card shows "Link coming soon".
  social: [
    { platform: "LinkedIn", handle: "Business History", url: "https://www.linkedin.com/company/business-history/", note: "New issues and calls for proposals." },
    { platform: "Bluesky", handle: "@businesshistory.bsky.social", url: "https://bsky.app/profile/businesshistory.bsky.social", note: "Follow us on Bluesky." },
    { platform: "YouTube", handle: "@businesshistory_journal", url: "https://www.youtube.com/@businesshistory_journal", note: "Video abstracts from our authors." }
  ],
  hashtag: "#bizhis",

  /* Video abstracts, shown as boxes under the social media links.
     featured: paste YouTube links of the videos to show, e.g. ["https://www.youtube.com/watch?v=XXXXXXXXXXX", "..."].
     If featured is empty, the first box plays the channel's latest uploads and the second links to the channel. */
  videos: {
    channel: "https://www.youtube.com/@businesshistory_journal",
    playlist: "UUgkez2OAAgFNX0FTMdCtAMg",
    featured: [
      "https://youtu.be/EQkflpfo9TQ",
      "https://youtube.com/shorts/1EbrXE1lsww",
      "https://youtube.com/shorts/BXWWdFQ-PAM"
    ]
  },

  /* Selected posts from our social media, newest first. Add by hand:
     copy the text (or a short excerpt), the date and the post's link.
     Format: { platform: "LinkedIn", date: "2026-12", url: "https://...", text: "..." }
     Leave the list empty to hide this block. */
  posts: []
};
