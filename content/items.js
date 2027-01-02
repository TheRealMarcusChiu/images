/* ──────────────────────────────────────────────────────────────────────────
   Gallery content — the single source of truth.

   Loaded directly by index.html via <script>, so it works on both file:// and
   GitHub Pages with NO build step. script.js derives everything else at
   runtime: it sorts by `date` (newest first), formats the displayed timestamp,
   builds the media URL from `file`, and measures each image's aspect ratio.

   To add an item, append an object below. Fields:
     type   "image" | "video" | "audio" | "youtube"          (required)
     date   ISO 8601, e.g. "2025-04-02T09:15:00.000-05:00"   (required)
     file   filename in content/media/   (required for image/video/audio)
     id     YouTube video id             (required for youtube)
     title  track name shown in the audio player & queue   (optional; audio)
     desc   hover caption                (optional)
     link   external URL; tile becomes clickable   (optional; image/video/audio)
     poster filename in content/media/ — video thumbnail or audio cover (optional)
   ────────────────────────────────────────────────────────────────────────── */
window.GALLERY_ITEMS = [
  { type: "quote", date: "2027-01-01T15:43:38.259-05:00",
    quote: "conversation isn't a performance, it's a service" },

  { type: "quote", date: "2027-01-01T15:31:54.581-05:00",
    quote: "people generally evaluate your intentions before evaluating your abilities" },

  { type: "quote", date: "2027-01-01T15:24:29.902-05:00",
    quote: "the way you speak changes the way people listens, the way you listen changes the way people speak" },

  { type: "quote", date: "2027-01-01T01:53:49.350-05:00",
    quote: "Single as a Pringle" },

  { type: "youtube", date: "2026-12-31T11:17:34.631-05:00", id: "H2zf8seMaD0" },

  { type: "youtube", date: "2026-12-30T19:10:34.004-05:00", id: "obWtl2tUaXU" },

  { type: "image", date: "2026-12-30T19:02:53.504-05:00", file: "2026-12-30T19:02:53.504-05:00.png",
    desc: "Proverbs 6:9", link: "https://biblehub.com/proverbs/6-9.htm" },

  { type: "video", date: "2026-12-30T17:16:29.313-05:00", file: "2026-12-30T17:16:29.313-05:00.mp4",
    poster: "2026-12-30T17:16:29.313-05:00-poster.jpg", tags: ["man speaking","microphone","text overlay","christian prayer","new year greeting","wooden wall","string lights","cap","camera","telescope"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-30T16:41:28.653-05:00", file: "2026-12-30T16:41:28.653-05:00.png",
    tags: ["biblical text","proverbs of solomon","hezekiah king of judah","glory of god","searching matters","heavens and earth","kings hearts","religious scripture","ancient wisdom","kingdom of judah"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-30T13:22:29.883-05:00",
    quote: "Sin makes life complicated, Godliness makes life simple" },

  { type: "quote", date: "2026-12-29T15:33:23.968-05:00",
    quote: "Sometimes peace begins when you stop fighting with your own mind" },

  { type: "youtube", date: "2026-12-29T15:27:28.875-05:00", id: "h_2fVy9cw1Y" },

  { type: "quote", date: "2026-12-29T15:24:46.153-05:00",
    quote: "God is good even when life isn't" },

  { type: "youtube", date: "2026-12-29T15:21:16.358-05:00", id: "0t6unSG7xxg" },

  { type: "image", date: "2026-12-29T01:38:14.594-05:00", file: "2026-12-29T01:38:14.594-05:00.png",
    tags: ["bible verse","1 peter","new international version","faith trials","grief trials","gold comparison","jesus christ revealed"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-29T01:36:28.369-05:00", file: "2026-12-29T01:36:28.369-05:00.png",
    tags: ["intellectual belief","tested belief","god is good","god provides","god knows what is best","jesus is sufficient","heaven is real","god loves me","trust god","emotional challenges"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-29T01:32:55.505-05:00",
    quote: "intellectual conviction vs tested conviction" },

  { type: "quote", date: "2026-12-29T01:16:25.056-05:00",
    quote: "If God never gives me the relationship I deeply desire, would I still desire God Himself?" },

  { type: "video", date: "2026-12-29T00:53:54.862-05:00", file: "2026-12-29T00:53:54.862-05:00.mp4",
    desc: "It's as beautiful as the crucifix", poster: "2026-12-29T00:53:54.862-05:00-poster.jpg", tags: ["man speaking","microphone","bookshelf","coffee mug","glass of water","interview setting","text overlay","glasses","suit jacket","gray t-shirt"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-27T00:18:31.824-05:00", file: "2026-12-27T00:18:31.824-05:00.png",
    tags: ["Bible verse","Romans 8:28","New International Version","Christian scripture","God works for good","faith","biblical reference","religious text","Christianity","scripture verse"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-27T00:15:04.417-05:00",
    quote: "if my wife ever leaves me - i'm going with her" },

  { type: "quote", date: "2026-12-27T00:07:09.102-05:00",
    quote: "murder is much more reasonable than divorce", author: "Peter Kreeft" },

  { type: "quote", date: "2026-12-26T23:33:01.065-05:00",
    quote: "God bless you. He has." },

  { type: "quote", date: "2026-12-26T23:31:38.370-05:00",
    quote: "It's as beautiful as the crucifix" },

  { type: "quote", date: "2026-12-26T23:26:24.017-05:00",
    quote: "Someone once told me that eventually, everyone you love will hurt you....intentional or not. Just make sure the people you keep around are worth suffering for" },

  { type: "youtube", date: "2026-12-26T23:25:29.372-05:00", id: "2v4CUk3AlP8" },

  { type: "youtube", date: "2026-12-26T23:17:42.999-05:00", id: "KZOVQHkxx3U" },

  { type: "youtube", date: "2026-12-26T21:39:43.367-05:00", id: "X5YO7EMLIsY" },

  { type: "quote", date: "2026-12-26T21:29:49.231-05:00",
    quote: "What do you want too be when you grow up? \"Kind\"" },

  { type: "youtube", date: "2026-12-26T21:06:36.000-05:00", id: "Y8dzUymjEQg" },

  { type: "image", date: "2026-12-25T15:07:52.754-05:00", file: "2026-12-25T15:07:52.754-05:00.png",
    link: "https://www.youtube.com/watch?v=QRynMvcOq4A" },

  { type: "quote", date: "2026-12-24T03:12:41.037-05:00",
    quote: "if someone asks you an intellectual question, answer with your head. If someone asks you an emotional question, answer with your heart" },

  { type: "quote", date: "2026-12-23T18:25:49.949-05:00",
    quote: "genuine faith grows after the prior surrender of the will, not the intensity of desire" },

  { type: "quote", date: "2026-12-23T01:33:10.141-05:00",
    quote: "only the suffering understands the suffering" },

  { type: "youtube", date: "2026-12-21T23:31:30.377-05:00", id: "YhuKsc2Wz38" },

  { type: "quote", date: "2026-12-21T22:29:13.025-05:00",
    quote: "something that is politically correct is factually incorrect" },

  { type: "image", date: "2026-12-21T18:51:56.016-05:00", file: "2026-12-21T18:51:56.016-05:00.png",
    tags: ["bible verse","1 john","new international version","confession of sins","forgiveness","sin","faithful and just","purification","deceiving ourselves","truth not in us"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-19T02:28:13.815-05:00",
    quote: "We are in that part of the movie where the scientists are warning us." },

  { type: "image", date: "2026-12-19T00:41:29.465-05:00", file: "2026-12-19T00:41:29.465-05:00.jpeg",
    tags: ["man","suit","tie","shirt","long hair","formal attire","business attire","blurred background","portrait","professional look"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-18T23:51:11.717-05:00",
    quote: "Brace yourself like a man", author: "Job 38:3, Job 40:7" },

  { type: "quote", date: "2026-12-18T23:31:03.323-05:00",
    quote: "Whatever you find to do with your hands, do it with all your might, for in Sheol, where you are going, there is no work or planning or knowledge or wisdom.", author: "Ecclesiastes 9:10", desc: "Death closes the opportunity for earthly labor, achievement, learning, and decisions. No one can recover neglected duties or redeem wasted days after departing this life. The certainty of death gives urgency to faithful obedience now, encouraging God’s people to number their days and live wisely before Him", link: "https://biblehub.com/ecclesiastes/9-10.htm" },

  { type: "quote", date: "2026-12-18T23:03:17.875-05:00",
    quote: "It's the only relationship your can't sabotage.  He will never leave you or forsake you" },

  { type: "image", date: "2026-12-18T14:54:20.685-05:00", file: "2026-12-18T14:54:20.685-05:00.png",
    tags: ["self-centered service","god-centered service","comparison chart","service motivation","religious service","motivational contrast","service mindset","spiritual service","service purpose","service attitude"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-18T14:05:14.609-05:00", file: "2026-12-18T14:05:14.609-05:00.png",
    tags: ["religious lyrics","Christian hymn","Jesus worship","glory and grace","spiritual text","verse repetition","black background","white text","faithful message","devotional poetry"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-18T13:42:46.002-05:00",
    quote: "Bread sustains the body, but it cannot provide the life, wisdom, or communion with God for which humanity was created" },

  { type: "quote", date: "2026-12-18T03:10:49.495-05:00",
    quote: "value God's presence more than God's presents" },

  { type: "youtube", date: "2026-12-18T02:56:08.378-05:00", id: "g6d9UOrbORI" },

  { type: "image", date: "2026-12-17T23:20:26.634-05:00", file: "2026-12-17T23:20:26.634-05:00.png",
    tags: ["bible verse","john 14:21","new international version","christian scripture","religious text","biblical quote","faith","gospel of john","love and obedience","scripture reference"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-17T22:55:38.954-05:00",
    quote: "AI can make you feel confident, but it cannot give you community" },

  { type: "image", date: "2026-12-17T16:15:28.218-05:00", file: "2026-12-17T16:15:28.218-05:00.png",
    tags: ["bible verse","1 john 4:12","new international version","christian scripture","religious text","god","love","faith","biblical reference","scripture citation"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-17T16:12:29.746-05:00", file: "2026-12-17T16:12:29.746-05:00.png",
    tags: ["bible verse","john 1:18","new international version","christian scripture","god and son relationship","biblical text","religious text","scripture reference","john 1","son of god"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-17T16:07:02.869-05:00",
    quote: "a transformative life is the best evidence of Jesus being real" },

  { type: "quote", date: "2026-12-17T03:41:55.213-05:00",
    quote: "Love can make obedience delightful, but love can also sustain obedience when it is costly." },

  { type: "quote", date: "2026-12-17T03:39:12.529-05:00",
    quote: "Love does not eliminate duty. It transforms duty into delight." },

  { type: "quote", date: "2026-12-17T03:28:52.782-05:00",
    quote: "Duty asks, “What must I do for you?” Love asks, “What would bring you joy?”" },

  { type: "quote", date: "2026-12-17T03:17:18.418-05:00",
    quote: "there is nothing worth living for - unless it's worth dying for" },

  { type: "image", date: "2026-12-17T02:45:20.064-05:00", file: "2026-12-17T02:45:20.064-05:00.png",
    tags: ["church prayer meeting","drought","umbrella","prayer for rain","religious story"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-17T02:32:29.587-05:00",
    quote: "Jesus is warning His disciples against developing a sense of spiritual entitlement because of their sacrifices", desc: "In regards to end of Matthew 19 and beginning of Matthew 20" },

  { type: "youtube", date: "2026-12-16T16:55:51.544-05:00", id: "bithVcq1Yr4",
    desc: "perhaps as i age - i do see the value of my virginity. how come in the past i feel so ashamed of it" },

  { type: "quote", date: "2026-12-16T03:19:20.417-05:00",
    quote: "This how u know your brother loves , he took time out of his busy day just to annoy u" },

  { type: "image", date: "2026-12-15T23:57:26.400-05:00", file: "2026-12-15T23:57:26.400-05:00.png",
    link: "https://www.thewarcry.org/articles/the-boy-who-shared-his-lunch-understanding-john-61-15/", tags: ["religious sermon","church drought prayer","umbrella metaphor","faith preparation","God's power manifestation","prayer for rain","church attendance growth","healing prayer","Kingdom service","blessings missed"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-15T23:18:39.901-05:00",
    quote: "God, you are my God. I will earnestly seek you. My soul thirsts for You", author: "Psalms 63:1" },

  { type: "quote", date: "2026-12-15T23:13:40.673-05:00",
    quote: "confession of faith is tested in the same way a scientific hypothesis is tested repeatedly", desc: "confession of faith is tested in the same way a scientific hypothesis is tested repeatedly" },

  { type: "image", date: "2026-12-14T08:41:59.907-05:00", file: "2026-12-14T08:41:59.907-05:00.jpeg",
    tags: ["green bread slices","green cookies","paper plate","baked goods","matcha flavor","chocolate chips","food platter","kitchen setting","tile floor","hand holding plate"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-14T02:38:49.361-05:00",
    quote: "Satisfy us in the morning with your steadfast love,\r\nthat we may rejoice and be glad all our days.", author: "Psalm 90:14" },

  { type: "youtube", date: "2026-12-13T22:46:09.561-05:00", id: "e1m0O6Te2Kw",
    desc: "i pout, sulk, and sink" },

  { type: "quote", date: "2026-12-13T13:24:24.667-05:00",
    quote: "being able to stand up for yourself or not means nothing when we eventually all bow down before the throne" },

  { type: "youtube", date: "2026-12-11T13:46:16.320-05:00", id: "2mPws92SUGY",
    desc: "For the LORD is our refuge" },

  { type: "youtube", date: "2026-12-09T18:12:36.780-05:00", id: "u50UPAXx_dY" },

  { type: "quote", date: "2026-12-09T04:25:59.470-05:00",
    quote: "My soul will be satisfied as with fat and rich food, and my mouth will praise you with joyful lips", author: "Psalm 63:5" },

  { type: "quote", date: "2026-12-09T03:52:07.692-05:00",
    quote: "But God, who comforts the downcast, comforted us by the coming of Titus, and not only by his coming but also by the comfort you had given him. He told us about your longing for me, your deep sorrow, your ardent concern for me, so that my joy was greater than ever.", author: "2 Corinthians 7:6–7", desc: "Notice how comfort travels. The Corinthians encouraged Titus, Titus brought that encouragement to Paul, and Paul calls the whole thing God comforting him." },

  { type: "youtube", date: "2026-12-09T03:41:57.241-05:00", id: "fRw4PeMdk84",
    desc: "facing death brings the mortification of idols" },

  { type: "youtube", date: "2026-12-09T02:10:58.435-05:00", id: "8nSGty3Asd4",
    desc: "this reminds me of offering a sacrifice of praise to God in Hebrews 13:15\r\nHer waiting months to say something to the person who changed her life. Her waiting months to giving gifts to the person who changed her life. We offer up both words of praise and gifts as reflected in Hebrews 13:15-16" },

  { type: "image", date: "2026-12-08T00:35:34.629-05:00", file: "2026-12-08T00:35:34.629-05:00.png",
    tags: ["bible verse","jeremiah 2:13","world english bible","religious text","scripture quote","water metaphor","living waters","broken cisterns"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-08T00:33:28.109-05:00", file: "2026-12-08T00:33:28.109-05:00.jpeg",
    tags: ["acoustic guitar","office desk","computer equipment","guitar headstock","Mitchell guitar","speakers","documents","mouse","electronics","cardboard box"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-12-08T00:26:03.402-05:00", file: "2026-12-08T00:26:03.402-05:00.png",
    desc: "sin has two inseparable parts: rejecting the true God and seeking life from substitutes", tags: ["text message","scripture reference","Christian counseling","Jeremiah 2:13","Philippians 4:6-7","broken cisterns","living water","anxiety","fear","Beverly"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-07T23:59:45.861-05:00",
    quote: "In seasons of plenty, my God is an awesome God.\r\nIn seasons of drought, my God is an awesome God." },

  { type: "image", date: "2026-12-07T23:11:03.307-05:00", file: "2026-12-07T23:11:03.307-05:00.png",
    tags: ["trinity theology","perichoresis","community group","playground friendship","shared meal","empty nesters","Greek word","Christian spirituality","relational experience","delighting in trinity"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-12-07T21:53:09.978-05:00",
    quote: "it's not please the lord, please the church, and please the world. it's please the LORD, bless the church, and reach the world." },

  { type: "quote", date: "2026-12-07T21:49:21.125-05:00",
    quote: "church is ultimately for the church" },

  { type: "quote", date: "2026-12-07T21:46:51.719-05:00",
    quote: "divorce the validation of God form the validation of the people" },

  { type: "youtube", date: "2026-12-07T21:36:31.684-05:00", id: "Tn_U8untI7o" },

  { type: "youtube", date: "2026-12-07T21:09:17.760-05:00", id: "uiUwEzvZhPg",
    desc: "marriage or jesus" },

  { type: "quote", date: "2026-12-07T18:48:45.307-05:00",
    quote: "it's God's gift not mine that identifies me" },

  { type: "quote", date: "2026-12-06T01:37:41.780-05:00",
    quote: "you've already achieved the goals that you said would make you happy" },

  { type: "quote", date: "2026-12-03T19:20:00.966-05:00",
    quote: "Never underestimate a man who overestimates himself" },

  { type: "youtube", date: "2026-11-30T13:03:10.701-05:00", id: "_ewfGjMYSLM" },

  { type: "image", date: "2026-11-28T19:34:46.201-05:00", file: "2026-11-28T19:34:46.201-05:00.jpeg",
    tags: ["Reddit app interface","Marriage discussion","Healthcare challenges","Caregiving responsibilities","Patient support","Medical equipment","Spouse care","Reddit comments","Top commenter","Health crisis"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:34:46.149-05:00", file: "2026-11-28T19:34:46.149-05:00.jpeg",
    tags: ["anime character","wisdom","fire","meme","text overlay","saying","chasing","stupid","polite","old man"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:34:46.126-05:00", file: "2026-11-28T19:34:46.126-05:00.jpeg",
    tags: ["dog resting","sunlit room","brick walls","large windows","indoor plants","bookshelf","TV screen","patterned rug","city view","dog bed"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:34:46.075-05:00", file: "2026-11-28T19:34:46.075-05:00.jpeg",
    tags: ["couple photo","men apologizing","argument resolution","text overlay","social media post","jeff m","sleeping on couch","percentage statistic","leather jacket","green puffer jacket"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:34:46.046-05:00", file: "2026-11-28T19:34:46.046-05:00.jpeg",
    tags: ["money stacks","gold bars","US dollars","gold","comparison","weight","currency","financial choice","social media post","tweet"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:34:46.009-05:00", file: "2026-11-28T19:34:46.009-05:00.jpeg",
    tags: ["social media tweet","competitive salary","salary vs bills","humorous tweet","Twitter conversation","workplace humor","financial struggle","salary negotiation","bill payment","salary joke"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:28:38.048-05:00", file: "2026-11-28T19:28:38.048-05:00.png",
    tags: ["social media post","tweet","family dinner","happy place","warm family","silent observer","memories","positive emotion","digital content","text-based"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:28:38.026-05:00", file: "2026-11-28T19:28:38.026-05:00.png",
    tags: ["grief quote","man singing","plaid shirt","microphone","church background","emotional text","music performance","outdoor stage","long hair","beard"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-11-28T19:28:37.931-05:00", file: "2026-11-28T19:28:37.931-05:00.webp",
    tags: ["functional depression","mental health","hidden struggle","work and family","emotional exhaustion"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-11-18T20:14:59.158-05:00", id: "jUl2QAayoP0" },

  { type: "youtube", date: "2026-11-18T19:21:29.387-05:00", id: "QbNfD5ekP2w" },

  { type: "quote", date: "2026-11-17T20:08:16.478-05:00",
    quote: "a poem dances finely between the familiar and the unknown" },

  { type: "youtube", date: "2026-11-16T18:10:16.091-05:00", id: "nR_8wypFZ2M" },

  { type: "youtube", date: "2026-11-16T01:52:05.401-05:00", id: "XKq5azWtrB0" },

  { type: "quote", date: "2026-11-16T01:43:58.045-05:00",
    quote: "The only one you must compare yourself with is yourself from yesterday" },

  { type: "image", date: "2026-11-14T16:14:48.588-05:00", file: "2026-11-14T16:14:48.588-05:00.png",
    tags: ["twitter post","andrej karpathy","language models","llm tips","asd-ste100","aerospace documentation","controlled language specification","writing style","readability","ai tips"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-11-14T02:55:18.343-05:00",
    quote: "there's nothing worse you can say to me, than what I can say to myself" },

  { type: "image", date: "2026-11-13T00:59:29.460-05:00", file: "2026-11-13T00:59:29.460-05:00.png",
    tags: ["text image","motivational quote","inspirational message","belief in you","positive affirmation","encouragement","support","personal growth","self confidence","hope"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-11-11T22:23:25.051-05:00",
    quote: "Don't let your past become your burden forever" },

  { type: "youtube", date: "2026-11-11T21:52:07.641-05:00", id: "s4IyddefhLQ" },

  { type: "youtube", date: "2026-11-11T19:25:36.642-05:00", id: "Jl-lo061-Hs" },

  { type: "quote", date: "2026-11-10T00:16:36.920-05:00",
    quote: "If you commit to nothing, you’ll be distracted by everything" },

  { type: "quote", date: "2026-11-09T23:24:40.747-05:00",
    quote: "Stress and nervousness are often signals that you’re avoiding something important" },

  { type: "quote", date: "2026-11-09T23:17:00.905-05:00",
    quote: "How blessed am I to have something that makes me tear up letting go of" },

  { type: "youtube", date: "2026-11-09T23:01:53.529-05:00", id: "Wu2CdY_vY3A" },

  { type: "youtube", date: "2026-11-09T19:18:04.039-05:00", id: "CgEZSYwiwrc" },

  { type: "quote", date: "2026-11-08T22:38:16.070-05:00",
    quote: "Your confidence far exceeds your competence" },

  { type: "youtube", date: "2026-11-08T22:36:44.568-05:00", id: "54XZXwEoRQ8" },

  { type: "quote", date: "2026-11-05T00:50:59.700-05:00",
    quote: "A Dad Directs, Advise, & Discuss." },

  { type: "youtube", date: "2026-11-04T19:29:43.500-05:00", id: "1TcSbDrIVII" },

  { type: "youtube", date: "2026-11-04T17:17:32.783-05:00", id: "2kEGMQfr2TE" },

  { type: "youtube", date: "2026-11-04T00:28:03.793-05:00", id: "gqNsQdlfo7c",
    desc: "Griefwalker - Directed by Tim Wilson - 2008\n\nDocumentary about Harvard-trained theologian Stephen Jenkinson, a grief counselor who teaches that death empowers us to live and that we must not only accept death but embrace it" },

  { type: "youtube", date: "2026-11-03T23:55:18.938-05:00", id: "qbkHfpdxDp4" },

  { type: "youtube", date: "2026-11-03T01:06:57.964-05:00", id: "hOdt5a1TkBA" },

  { type: "quote", date: "2026-11-03T00:30:47.789-05:00",
    quote: "If no one believes in you.... You're unbelievable" },

  { type: "youtube", date: "2026-11-02T17:49:14.309-05:00", id: "WLdk4kG9Yks" },

  { type: "quote", date: "2026-10-30T17:51:24.046-05:00",
    quote: "Your failures aren't failures they are lessons." },

  { type: "image", date: "2026-10-30T00:07:08.259-05:00", file: "2026-10-30T00:07:08.259-05:00.png",
    link: "https://git.marcuschiu.com/github-pages-directory/", tags: ["grief quote","text on black background","emotional message","mental health","healing process"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-10-29T22:09:34.322-05:00",
    quote: "debating is about winning, deliberating is about figuring out the right answer" },

  { type: "image", date: "2026-10-27T00:02:48.154-05:00", file: "2026-10-27T00:02:48.154-05:00.webp",
    tags: ["intellectual loneliness","deep talks","complexity tolerance","nuance avoidance","social exhaustion","thoughtful communication","vibes and reels","script adherence","small talk alienation","thinking people"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:48.119-05:00", file: "2026-10-27T00:02:48.119-05:00.webp",
    tags: ["writing process","personal growth","book reading","self transformation","creative expression","thought articulation","life change","journaling","reflective writing","emotional connection"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:48.088-05:00", file: "2026-10-27T00:02:48.088-05:00.webp",
    tags: ["book quote","marriage advice","Anne Brontë","The Tenant of Wildfell Hall","love and marriage","single life","marriage caution","literary text","19th century literature","romance novel"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:48.051-05:00", file: "2026-10-27T00:02:48.051-05:00.webp",
    tags: ["love vulnerability","heart broken","selfishness","casket metaphor","emotional protection","text excerpt","philosophical text","literary quote","introspection","emotional safety"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:48.018-05:00", file: "2026-10-27T00:02:48.018-05:00.webp",
    tags: ["The Art of Living","happiness factors","human mind","physical health","mental health","personal relationships","marriage","family","friendships","art and nature"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:47.989-05:00", file: "2026-10-27T00:02:47.989-05:00.webp",
    tags: ["Jung psychology","heartbreak healing","ego surrender","self-acceptance","initiatory ordeal","love projections","reclaiming inner resources","Red Book","soul energy","radical acceptance"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:47.913-05:00", file: "2026-10-27T00:02:47.913-05:00.webp",
    tags: ["love yourself","self-love","emotional pain","red-hot iron metaphor","personal growth","self-discovery","love test","relationship introspection","inner journey","existential question"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:47.867-05:00", file: "2026-10-27T00:02:47.867-05:00.webp",
    tags: ["quote","inspirational quote","humanity","gentleman","lady","God","words","universe","hope","The Medicine of Hope"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:47.665-05:00", file: "2026-10-27T00:02:47.665-05:00.webp",
    tags: ["quote","philosophy","mountain metaphor","climbing","memory","knowledge","inspiration","life lesson","text image","motivational"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-27T00:02:47.563-05:00", file: "2026-10-27T00:02:47.563-05:00.webp",
    tags: ["water droplet","rock","consistency","intensity","perseverance","motivational quote","daily effort","long-term progress","patience","slow progress"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-26T12:47:08.877-05:00", file: "2026-10-26T12:47:08.877-05:00.webp",
    desc: "he who gave us the breathe of life, breathe his last on the cross", tags: ["crucifixion","christ","cross","inri","crown of thorns","red robe","geometric lines","religious art","sacred imagery","jesus christ"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-26T11:37:42.437-05:00", file: "2026-10-26T11:37:42.437-05:00.png",
    tags: ["comic","internet","bed","conversation","stick figure","text bubble","computer","meme","online","wrong"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-10-25T11:54:35.026-05:00", id: "bImGFgNe0XI" },

  { type: "quote", date: "2026-10-24T20:45:41.472-05:00",
    quote: "you can't have an easy life and a great character" },

  { type: "quote", date: "2026-10-24T04:17:41.413-05:00",
    quote: "the opposite of grief isn't happiness; the opposite of grief is forgetting" },

  { type: "quote", date: "2026-10-24T04:16:19.551-05:00",
    quote: "Grief is the price we pay for love." },

  { type: "quote", date: "2026-10-23T03:28:31.158-05:00",
    quote: "Grief is just love with no place to go." },

  { type: "image", date: "2026-10-23T02:02:38.516-05:00", file: "2026-10-23T02:02:38.516-05:00.jpg",
    tags: ["movie poster","the visitor","man playing drum","subway bench","blurred figure","film critic quote","oscar nomination","director credit","station agent","sideways"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-10-23T00:10:06.911-05:00", id: "Ybhq8ZwTOdo",
    desc: "everywhere he looks he sees her" },

  { type: "quote", date: "2026-10-21T22:43:12.353-05:00",
    quote: "im a slave to freedom" },

  { type: "quote", date: "2026-10-21T16:48:47.973-05:00",
    quote: "The grass isn’t greener on the other side, it’s green where you water it" },

  { type: "quote", date: "2026-10-21T16:47:24.147-05:00",
    quote: "A test drive tests the car. Marriage tests the driver" },

  { type: "youtube", date: "2026-10-21T16:46:43.154-05:00", id: "BpawFQ31fr4" },

  { type: "image", date: "2026-10-21T02:19:01.010-05:00", file: "2026-10-21T02:19:01.010-05:00.webp",
    tags: ["gradient descent graph","LLM distribution","human distribution","random distribution","X.com tweet","Adam Zachary Wasserman","probability distribution","bell curve","machine learning","data visualization"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-10-21T00:57:09.617-05:00",
    quote: "Zeke has largely given up. He sees life as a process of reproduction and suffering, with little reason to resist death.\r\n\r\nArmin offers another perspective: seemingly insignificant experiences—running with friends, reading a book, enjoying a moment—can make being alive worthwhile." },

  { type: "youtube", date: "2026-10-19T17:47:26.345-05:00", id: "vP-4rNXfTTs" },

  { type: "quote", date: "2026-10-18T18:15:42.654-05:00",
    quote: "worship predicts identity, and identity predicts both pride and anxiety" },

  { type: "quote", date: "2026-10-18T17:54:14.295-05:00",
    quote: "I found a lot of errors in the Bible. I realized they all pointed to me." },

  { type: "youtube", date: "2026-10-18T15:49:02.267-05:00", id: "vDfuD7tU8p8" },

  { type: "quote", date: "2026-10-18T15:48:49.622-05:00",
    quote: "Amazing grace how sweet the sound who saved a wretch like me" },

  { type: "quote", date: "2026-10-17T20:00:03.227-05:00",
    quote: "interesting music is all about making arrangements that sound almost like a question/answer type situation" },

  { type: "youtube", date: "2026-10-17T19:44:35.673-05:00", id: "iOxT3U4MCzE" },

  { type: "youtube", date: "2026-10-16T22:35:36.073-05:00", id: "3Q20TMkJUjo" },

  { type: "image", date: "2026-10-15T19:04:20.261-05:00", file: "2026-10-15T19:04:20.261-05:00.png",
    tags: ["social media comment","cancer support","stage 4 cancer","online conversation","emotional support","user interaction","digital discussion","health discussion","personal story","anonymous user"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:53.247-05:00", file: "2026-10-15T19:02:53.247-05:00.png",
    tags: ["social media post","twitter","breakup","restaurant","closed down","pinkie","@pinkamaniaa","5.15pm","8 9 26","4.6m views"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:53.220-05:00", file: "2026-10-15T19:02:53.220-05:00.jpeg",
    tags: ["pink suitcase","emotional baggage","vacation","meme","text overlay","frowning luggage","wooden floor","corner","hand gesture","humor"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:53.191-05:00", file: "2026-10-15T19:02:53.191-05:00.jpeg",
    tags: ["google street view","redacted image","public toilet","flock ceo","lawn privacy","surveillance tech","internet backlash","poetic justice","aerial view","house redaction"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:53.152-05:00", file: "2026-10-15T19:02:53.152-05:00.jpeg",
    tags: ["GPT-6 Astra","Minecraft","AI agent","blaze rod farm","warped forest","Endermen","creepers","potato farming","AI demoralization","GenAl Works"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:53.093-05:00", file: "2026-10-15T19:02:53.093-05:00.jpeg",
    tags: ["pinball machine","Pokémon","Stern pinball","arcade game","pikachu","bulbasaur","charmander","gumball","monsters","pinball playfield"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:53.017-05:00", file: "2026-10-15T19:02:53.017-05:00.jpeg",
    tags: ["social media post","tweet","apocalypse dream","relationship","dream interpretation","male perspective","cheating in dream","irritated","text message","internet meme"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:52.995-05:00", file: "2026-10-15T19:02:52.995-05:00.jpeg",
    tags: ["disaster relief camp","community gathering","movie screening","tents","ruined buildings","children","UNICEF","evening","refugee settlement","projection screen"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-15T19:02:52.925-05:00", file: "2026-10-15T19:02:52.925-05:00.jpeg",
    tags: ["social media comment","egg carton","anonymous user","cat profile picture","upvote count","reply button","digital interaction","internet culture","humor","anonymous internet comment"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-10-15T18:55:16.577-05:00", id: "VP1XAz_CeYg" },

  { type: "youtube", date: "2026-10-15T17:10:20.158-05:00", id: "ebHZhK54spQ" },

  { type: "youtube", date: "2026-10-12T23:01:15.357-05:00", id: "3mIQxuERvyo" },

  { type: "quote", date: "2026-10-12T17:55:03.000-05:00",
    quote: "You see, In their last moments, people show you who they really are", author: "Joker" },

  { type: "image", date: "2026-10-12T15:36:57.474-05:00", file: "2026-10-12T15:36:57.474-05:00.webp",
    tags: ["boat on clouds","two people","birthday cake","flying boat","cloudy sky","art painting","people in boat","celebration","fantasy scene","cloud background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-12T15:36:57.444-05:00", file: "2026-10-12T15:36:57.444-05:00.webp",
    tags: ["bedroom","couple sleeping","sunlight through window","Sunday morning","quiet atmosphere","blanket","city view","intimate moment","soft lighting","text overlay"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-12T15:36:57.394-05:00", file: "2026-10-12T15:36:57.394-05:00.webp",
    tags: ["snoopy","charlie brown","peanuts comic strip","sunset landscape","mountain backdrop","grass field","house with red roof","trees","text overlay","lucky sentiment"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-12T15:36:57.353-05:00", file: "2026-10-12T15:36:57.353-05:00.webp",
    tags: ["mason jar","black ball","affection","shrinking","growing","relationship","metaphor","illustration","text","comparison"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-12T15:36:57.311-05:00", file: "2026-10-12T15:36:57.311-05:00.webp",
    tags: ["cat","human legs","text bubble","pet me","with your eyes freak","meme","two-panel comic","yellow cat","socks","paw"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-12T15:36:57.222-05:00", file: "2026-10-12T15:36:57.222-05:00.webp",
    tags: ["O'Reilly","Deploy First Pray Later","animal characters","praying","pipeline","humorous","book cover","fairy tale style","squirrel","rabbit"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-10-12T15:31:10.678-05:00", id: "oApxfVNfXGE",
    desc: "🥹" },

  { type: "youtube", date: "2026-10-10T16:12:08.080-05:00", id: "Sb61XhPBsFU" },

  { type: "youtube", date: "2026-10-10T15:05:35.154-05:00", id: "ao7VxMUu2tc" },

  { type: "youtube", date: "2026-10-10T12:21:06.726-05:00", id: "ekEoGeKQRAs" },

  { type: "quote", date: "2026-10-09T16:32:55.364-05:00",
    quote: "but at a certain point it doesn't matter - a life is ending while another isn't." },

  { type: "quote", date: "2026-10-09T16:24:30.686-05:00",
    quote: "However you grieve is correct." },

  { type: "image", date: "2026-10-09T16:18:21.210-05:00", file: "2026-10-09T16:18:21.210-05:00.webp",
    desc: "A Detroit style pizza I made for my wife and her friend.\r\n\r\nMy wife is 36 and has a rare disease that causes low vision, mobility issues (Parkinsonsims) and dementia like symptoms related to memory loss, etc. Her older sister passed away in 2024 from the same disease at the age of 35 and my wife was diagnosed in May of 2024.\r\n\r\nShe still remembers me, but a lot of who she was is gone. My wife was a big fan of all things fantasy, a huge fan of Lord of the Rings and a general nerd. I can’t remember when she last talked about Lord of the Rings, though she and her friend watched Clue when I made that pizza.\r\n\r\nMost of my time with her is dealing with her immediate needs. Managing her meds, doing chores, cooking her food and even putting toothpaste on her tooth brush. I know things will get worse; in some ways they have gotten worse over the last couple of years. I did finally convince her to use her wheelchair when we go out places.\r\n\r\nThat said…I feel incredibly lost. My person isn’t really here any more. While I have wonderful support from her mom and other sister, I still don’t have my wife really. I can take her out on a date…but in truth it’s mainly me making sure she is okay during whatever outing we do.\r\n\r\nMy friends try to understand, but none of them have dealt with someone who has had dementia. Even their parents.\r\n\r\nI honestly don’t even know what I’m posting this other than the sense of loss that I have. In some ways I feel selfish about the loneliness; I’m not the one dying after all but I know that selfish feeling isn’t healthy. I miss her. I miss having a partner, a friend, romance and my person.\r\n\r\nEdit:\r\n\r\nJust wanted to thank everyone for their support. I learned about a new subreddit that I should follow, received a lot of kind words and encouragement for something that I already knew, that I should start up therapy again.\r\n\r\nMy wife doesn't have Huntington's, sadly her neurologist isn't even able to identify her disease. It's similar enough to some of the spinocerebellar ataxias. She, and her late sister, suffer from cone dystrophy which impacts her acuity and vision. Her cerebellum has significant atrophy which impacts her motor control, balance and movement. This is harder especially with her lack of depth perception.\r\n\r\nCognitive impairment, memory loss, aphasia are all things that she suffers from. Her sister also had seizures, though my wife hasn't had those.\r\n\r\nMy wife used to love to write poetry and that's one of the saddest things that she's lost. She has tried to write some over the past year, but her desire to do so has diminished. With her aphasia and struggle with words that was one of her favorite activities that was first to go.\r\n\r\nShe was the perfect kind of nerd for me. A fan of the Lord of the Rings extended editions, though I honestly struggled to sit through those. She loved the latest Spider-Man movie and wants to see the new Jumanji one. I think those are easier for her to associate with since she grew up with the original Jumanji and we've watched a lot of the Marvel movies.\r\n\r\nEdit 2: Not entirely sure why my comments don't seem to be showing up. I turned off some privacy feature.\r\n\r\nTo u/PressureCoomer I am indeed a human. So is my wife for that matter. Unless I was replaced at birth...my brother did call me an alien once.", link: "https://www.reddit.com/r/BoyDinnerDiaries/comments/1x16znx/my_wife_is_dying_and_i_miss_her/", tags: ["pepperoni pizza","cheesy pizza","square pizza","baked pizza","pizza on cooling rack","pizza topping","Italian food","homemade pizza","pizza crust","pizza slice"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-08T20:36:45.656-05:00", file: "2026-10-08T20:36:45.656-05:00.png",
    tags: ["religious friendship","god's answer","faith-based relationship","spiritual friendship","biblical principles"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-10-08T20:36:01.855-05:00", file: "2026-10-08T20:36:01.855-05:00.png",
    tags: ["twitter interface","religious discussion","jesus historical figure","luke 19:40","silicon circuits","social media debate","grok account","xavi tweet","resurrection accounts","mythological figures"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-10-08T00:17:20.722-05:00", id: "rEOtuFma0iQ" },

  { type: "youtube", date: "2026-10-07T23:33:55.047-05:00", id: "6bvjFOwa4Bk" },

  { type: "youtube", date: "2026-10-06T23:36:12.244-05:00", id: "V9ZWYGWSWJs" },

  { type: "youtube", date: "2026-10-06T18:46:09.874-05:00", id: "7k3lJW67xuY" },

  { type: "youtube", date: "2026-10-01T22:39:16.830-05:00", id: "mQCtXRtRuBc" },

  { type: "youtube", date: "2026-10-01T18:25:17.591-05:00", id: "s2a-DsX9Ezg" },

  { type: "quote", date: "2026-09-29T19:02:29.641-05:00",
    quote: "marriage isn't for the people who are married - it's for the children" },

  { type: "youtube", date: "2026-09-28T22:39:33.291-05:00", id: "zLETXEP0Tno" },

  { type: "youtube", date: "2026-09-28T16:58:30.010-05:00", id: "LdQLqmIt6I4" },

  { type: "youtube", date: "2026-09-27T07:39:22.850-05:00", id: "9csIrM8u614" },

  { type: "youtube", date: "2026-09-26T18:09:32.113-05:00", id: "9csIrM8u614" },

  { type: "youtube", date: "2026-09-26T14:12:56.436-05:00", id: "VJhoP3l5hHQ" },

  { type: "image", date: "2026-09-26T02:08:01.121-05:00", file: "2026-09-26T02:08:01.121-05:00.png",
    tags: ["dictionary definition","book page","text overlay","emotional memory","wallowing","sense memory","thoroughly mulled","drained emotion","yellow background","hand holding book"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-09-26T02:08:01.075-05:00", file: "2026-09-26T02:08:01.075-05:00.png",
    tags: ["dictionary definition","text overlay","SISO definition","solitary experience","shared experience","wordplay","humorous definition","printed text","book page","handheld device"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-09-26T02:08:01.016-05:00", file: "2026-09-26T02:08:01.016-05:00.jpeg",
    tags: ["handheld device","flipper","orange button","screen","white casing","remote control","digital display","gaming accessory","portable gadget","indoor setting"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-09-26T02:06:57.307-05:00", id: "OSdD860DTJw" },

  { type: "quote", date: "2026-09-23T10:05:25.035-05:00",
    quote: "Where your world ends mine begins" },

  { type: "youtube", date: "2026-09-23T10:00:01.691-05:00", id: "5v8aEnMNQmE",
    desc: "That's not being narrow-minded , that's being specific" },

  { type: "quote", date: "2026-09-23T09:57:18.080-05:00",
    quote: "When we sing it makes the devil mad" },

  { type: "quote", date: "2026-09-23T09:55:42.903-05:00",
    quote: "we didn't come here to get out, we come here to have church" },

  { type: "youtube", date: "2026-09-23T00:42:24.700-05:00", id: "tHp8eThI2qk",
    desc: "Tim's fav" },

  { type: "quote", date: "2026-09-22T18:19:48.024-05:00",
    quote: "AI can't take jobs - bc people are confusing tasks with jobs" },

  { type: "quote", date: "2026-09-21T16:05:47.463-05:00",
    quote: "There is a kind of happiness and wonder that makes you serious", author: "C.S. Lewis - The Last Battle" },

  { type: "youtube", date: "2026-09-20T22:10:32.570-05:00", id: "8co3CJjNYMU" },

  { type: "youtube", date: "2026-09-20T20:47:31.468-05:00", id: "qzAZXlsnBgg" },

  { type: "youtube", date: "2026-09-20T20:42:51.378-05:00", id: "rUD4qSPV_Ps" },

  { type: "youtube", date: "2026-09-20T20:40:30.862-05:00", id: "3ldibE9oAok",
    desc: "interesting", link: "https://thunderstruck.org/evel-knievels-leap-of-faith/?utm_source=chatgpt.com" },

  { type: "youtube", date: "2026-09-19T14:54:47.640-05:00", id: "EPQrnJR28ps" },

  { type: "quote", date: "2026-09-15T13:50:47.626-05:00",
    quote: "live a life following 1 principle: speak the truth" },

  { type: "quote", date: "2026-09-14T22:53:41.664-05:00",
    quote: "If you know who or what a person builds their identity around, you can understand what fuels their pride and what stirs their anxiety" },

  { type: "quote", date: "2026-09-14T12:41:48.525-05:00",
    quote: "if you want to begin to know a person - you got to give up distance" },

  { type: "image", date: "2026-09-10T10:52:56.069-05:00", file: "2026-09-10T10:52:56.069-05:00.jpeg",
    tags: ["birthday cake","watermelon cake","fruit decoration","candles","strawberries","blueberries","cherries","three-tiered cake","glass cake stand","indoor setting"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-09-10T10:52:56.041-05:00", file: "2026-09-10T10:52:56.041-05:00.png",
    tags: ["love and receiving","biblical themes","grace","reciprocity","spiritual love","Christian teachings","giving and receiving","humility in love","love as gift","healthy love"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-09-10T10:52:55.988-05:00", file: "2026-09-10T10:52:55.988-05:00.jpeg",
    tags: ["stitch plush toy","blue character","red outfit","hand holding","cartoon character","Disney character","furry toy","sitting pose","large ears","closed eyes"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-09-10T10:52:55.918-05:00", file: "2026-09-10T10:52:55.918-05:00.jpeg",
    tags: ["hebrew translation","biblical phrase","isaiah 53:5","1 peter 2:24","messiah suffering","spiritual healing","chaburah word","chaver root","theological meaning","brave search"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-09-10T10:52:55.876-05:00", file: "2026-09-10T10:52:55.876-05:00.jpeg",
    tags: ["pink dumbbell cake","dumbbell shaped dessert","cake with pink icing","dumbbell cake","edible dumbbell","cake decoration","pink cake","dumbbell cake slice","cake with filling","dumbbell shaped food"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-09-10T09:41:45.540-05:00", id: "tyOFnmZ5bho" },

  { type: "youtube", date: "2026-09-09T11:57:15.405-05:00", id: "IPURy4mP1zU" },

  { type: "quote", date: "2026-09-08T00:07:04.016-05:00",
    quote: "we may not see God directly, yet God’s indwelling love becomes visible among people who love one another", author: "1 John 4:12 MCV (Marcus Chiu Version)" },

  { type: "image", date: "2026-09-07T21:48:21.201-05:00", file: "2026-09-07T21:48:21.201-05:00.jpeg",
    desc: "millstone", tags: ["stone mill","grinding stone","traditional mill","wooden handle","ancient machinery","farm equipment","grain processing","hand mill","milling stone","rustic tool"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-09-07T10:30:03.056-05:00", id: "heQJOoFN_-w" },

  { type: "quote", date: "2026-09-07T02:03:10.049-05:00",
    quote: "I have never known a greater instrument than the mill of suffering to bring you near to God", author: "Amy Carmichael (1867–1951)", desc: "Irish missionary to India who founded the Dohnavur Fellowship and wrote extensively on the Christian life, is widely associated with reflections on suffering as a means of drawing nearer to God.\r\n\r\nIn 1931, when Amy Carmichael was in her early sixties, she fell into an uncovered pit (or similar opening) while walking in the dark during a ministry trip. The accident broke her leg, dislocated her ankle, and twisted her spine.\r\n\r\nThe injuries left her largely bedridden and in nearly constant pain for the remaining twenty years of her life (until her death in 1951). She spent those years mostly confined to her room at Dohnavur, often lying down because of the spinal damage and ongoing discomfort. From that place she continued writing books, letters, and poems, and she still directed the work of the Fellowship as best she could." },

  { type: "quote", date: "2026-09-07T01:54:43.680-05:00",
    quote: "You cannot know someone without spending time with that person" },

  { type: "youtube", date: "2026-09-07T00:46:41.302-05:00", id: "HMFqEr59SEE" },

  { type: "youtube", date: "2026-09-06T00:09:45.082-05:00", id: "tznIUEBjezU" },

  { type: "image", date: "2026-09-03T21:32:08.209-05:00", file: "2026-09-03T21:32:08.209-05:00.jpeg",
    desc: "matcha chiffon cake :)", tags: ["green cake","ring cake","kitchen sink","blue sponge","cake knife","baking","unfrosted","round cake","food photography","homemade"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-09-03T17:49:37.538-05:00",
    quote: "they say to be great is to be misunderstood - but to be loved is to be understood. It is greater to be loved than to be great" },

  { type: "quote", date: "2026-08-28T23:45:17.819-05:00",
    quote: "And this I call tasting, when I do with my very heart believe that Christ has given Himself to me, and that I have my full interest in Him—that He hears and answers for all my sins, transgressions, and harms—and that His life is my life", author: "Martin Luther" },

  { type: "quote", date: "2026-08-28T23:41:04.247-05:00",
    quote: "the greatest pleasure that god has given you is to see him through the eyes of faith, this is what will make heaven heaven. It consists in a sense of the heart of the supreme beauty and sweetness of the holiness and moral perfection of divine things... when this persuasion is thoroughly settled upon my soul it yieldeth  wonderful and incredible taste.", author: "Jonathan Edwards" },

  { type: "image", date: "2026-08-28T22:15:34.039-05:00", file: "2026-08-28T22:15:34.039-05:00.webp",
    desc: "Looking for Alice - i guess i'm not weird to not have a type", link: "https://www.henrikkarlsson.xyz/p/looking-for-alice", tags: ["woman","black and white photograph","floral patterned shirt","short hair","outdoor setting","vintage style","portrait","neutral background","mid-century fashion","soft focus"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-28T15:03:54.741-05:00",
    quote: "I wonder what's it like to be Uriah in 2 Samuel 11–12 - then hear that David is a \"man after God's heart\".", author: "2 Samuel 11–12" },

  { type: "youtube", date: "2026-08-27T23:26:55.625-05:00", id: "JF0U5z5XA9M",
    desc: "See quote on the Summary of Proverbs" },

  { type: "quote", date: "2026-08-27T23:18:31.816-05:00",
    quote: "a fool learns from his experience, a wise person learns from the experience of others", author: "Summary of Proverbs", link: "https://www.youtube.com/shorts/JF0U5z5XA9M" },

  { type: "image", date: "2026-08-27T16:45:32.780-05:00", file: "2026-08-27T16:45:32.780-05:00.webp",
    desc: "I've made matcha white chocolate macadamia nut muffins (it's in the back)", tags: ["brown butter miso dark chocolate cookies","food container","label","miso","dark chocolate","cookies","seeds","plastic container","green text","label tape"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-27T14:31:17.078-05:00",
    quote: "the legal system is based on money" },

  { type: "quote", date: "2026-08-27T06:59:52.108-05:00",
    quote: "romance is when two are face-to-face admiring each other, friendship is when two are side-by-side admiring (the same thing | what's in front of them)" },

  { type: "quote", date: "2026-08-26T14:45:05.220-05:00",
    quote: "anything worth having takes time" },

  { type: "quote", date: "2026-08-26T14:04:34.971-05:00",
    quote: "Suffering is such a privilege: it moves us towards thinking about essential things, it shakes us out of short-sighted complacency. When I was a boy, it was believed that suffering proves such a hidden blessing that you should be willing to pay for it.", author: "90 yr old Japanese Painter" },

  { type: "image", date: "2026-08-26T13:49:32.145-05:00", file: "2026-08-26T13:49:32.145-05:00.webp",
    tags: ["bedroom","bed","mugs","coffee","text overlay","pillow","blanket","warm lighting","cozy","morning"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:32.098-05:00", file: "2026-08-26T13:49:32.098-05:00.webp",
    tags: ["tree","flowers","landscape","nature","text","quote","blue sky","mountains","bushes","sunlight"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:32.038-05:00", file: "2026-08-26T13:49:32.038-05:00.webp",
    tags: ["page number 94","text excerpt","maturity definition","childhood play seriousness","book page"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:32.020-05:00", file: "2026-08-26T13:49:32.020-05:00.webp",
    tags: ["iceberg","text overlay","love message","water","sky","birds","comparison","emotional expression","visual metaphor","relationship"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:31.996-05:00", file: "2026-08-26T13:49:31.996-05:00.webp",
    tags: ["landscape painting","sunset","mountains","forest","path","digital art","painting software","clouds","nature scene","digital illustration"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:31.975-05:00", file: "2026-08-26T13:49:31.975-05:00.webp",
    tags: ["shared cause diagram","intermediary diagram","metric manipulation diagram","goal metric relationship","cause effect diagram","diagram with X","X as central element","metric and goal nodes","flowchart","conceptual diagram"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:31.952-05:00", file: "2026-08-26T13:49:31.952-05:00.webp",
    tags: ["letters to your ex","interactive art installation","waterworks food hall","toronto","ex letters","guest participation","booklet","business cards","exhibition display","wooden table"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:31.917-05:00", file: "2026-08-26T13:49:31.917-05:00.webp",
    tags: ["social media post","TikTok","scrolling","searching","question","user comment","views","likes","comments","digital content"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-26T13:49:31.897-05:00", file: "2026-08-26T13:49:31.897-05:00.webp",
    tags: ["stacked wooden blocks","STEM","linear algebra","office desk","computer mouse","monitor","bookshelf","mathematical concept","educational model","wooden blocks structure"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-26T12:33:21.422-05:00",
    quote: "Heroes would kill their mom for the world, villains would kill the world for their mom" },

  { type: "youtube", date: "2026-08-25T21:13:26.671-05:00", id: "iKZ72_50mQ0" },

  { type: "image", date: "2026-08-25T10:13:26.322-05:00", file: "2026-08-25T10:13:26.322-05:00.webp",
    tags: ["tangerines","peeled tangerines","plate with fruit","fruit plate","text overlay","love message","thousand tangerines","orange fruit","ceramic plate","decorative plate"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-25T10:13:26.296-05:00", file: "2026-08-25T10:13:26.296-05:00.webp",
    tags: ["abstract art","colorful shapes","minimalist design","geometric forms","simple characters","flat design","solid colors","rounded shapes","silhouette","closed eyes"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-25T10:13:26.282-05:00", file: "2026-08-25T10:13:26.282-05:00.webp",
    tags: ["too cold","too hot","just right","comic strip","weather extremes","person in coat","sitting on couch","hot and cold","mood contrast","illustration"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-25T10:13:26.261-05:00", file: "2026-08-25T10:13:26.261-05:00.webp",
    tags: ["mathematical sequence","chaotic heart sequence","Hofstadter sequence","recurrence relation","fractal pattern","pink scatter plot","numerical analysis","mathematical visualization","sequence comparison","discrete mathematics"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-25T10:13:26.185-05:00", file: "2026-08-25T10:13:26.185-05:00.webp",
    tags: ["man in white shirt","black tie","office setting","astronomy posters","New York City poster","technology limitation quote","desk with models","moustache","film still","1960s style"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-25T10:13:26.167-05:00", file: "2026-08-25T10:13:26.167-05:00.webp",
    tags: ["woman at table","night setting","conversation","subtitles","restaurant scene","dining table","blurred background","casual attire","tableware","indoor lighting"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-25T10:13:26.149-05:00", file: "2026-08-25T10:13:26.149-05:00.webp",
    tags: ["stitch sleeping","lilo and stitch","blue alien","cartoon character","animated character","sleeping pose","large eye","green background","red cushion","character design"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-08-24T22:03:17.206-05:00", id: "P3gQAkmqzbw",
    desc: "I will cry out in faith even when I don't feel Your presence" },

  { type: "image", date: "2026-08-21T12:40:40.887-05:00", file: "2026-08-21T12:40:40.887-05:00.png",
    desc: "got tired of reading Psalm 42 on biblehub - so i decided to go onto biblegateway for the verse of the day (this is something i used to do) and it's a verse on Psalm 42:8. I've studied up to verse 5 today and I'm just muttered WTF when i saw this lol", tags: ["psalm 42:8","new international version","bible verse","religious text","prayer","god","lord","day and night","faith","scripture"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-21T11:28:41.512-05:00",
    quote: "Do not store up for yourselves treasures on earth, where moth and rust destroy, and where thieves break in and steal. 20But store up for yourselves treasures in heaven, where moth and rust do not destroy, and where thieves do not break in and steal. 21For where your treasure is, there your heart will be also.", author: "Matthew 6:19-21" },

  { type: "quote", date: "2026-08-21T10:58:07.017-05:00",
    quote: "One thing I have asked of the LORD; this is what I desire: to dwell in the house of the LORD all the days of my life, to gaze on the beauty of the LORD and seek Him in His temple.", author: "Psalm 27:4", desc: "the beauty of the lord", link: "https://git.marcuschiu.com/thoughts/?slug=2026-06-23--What-is-Beauty%3F" },

  { type: "quote", date: "2026-08-20T23:59:44.522-05:00",
    quote: "My soul is satisfied as with the richest of foods; with joyful lips my mouth will praise You. When I remember You on my bed, I think of You through the watches of the night.", author: "Psalms 63:5-6", desc: "In biblical times, the bed was not only a place for rest but also a place for contemplation and prayer. The psalmist, traditionally understood to be David, often found solace in remembering God during times of distress. This act of remembrance is a deliberate choice to focus on God's faithfulness and character. The bed, a place of vulnerability and rest, becomes a sanctuary for spiritual reflection. This practice is echoed in other scriptures, such as Psalm 4:4, where meditation in the heart upon the bed is encouraged. It signifies a deep, personal relationship with God, where even in solitude, the believer seeks communion with the Divine.\n\nThe reference to \"your bed\" suggests a time of personal reflection and introspection, often associated with the quiet and solitude of night. In ancient Israel, the bed was not only a place for rest but also a setting for meditation and prayer. This phrase encourages individuals to take time away from the distractions of daily life to examine their hearts and actions. The bed, as a private space, symbolizes a place where one can be honest with oneself and with God." },

  { type: "quote", date: "2026-08-20T23:47:41.226-05:00",
    quote: "Because Your loving devotion is better than life, my lips will glorify You.", author: "Psalm 63:3", desc: "In the biblical context, life is the most precious gift, yet the psalmist declares God's love surpasses even this" },

  { type: "image", date: "2026-08-20T23:34:15.329-05:00", file: "2026-08-20T23:34:15.329-05:00.png",
    desc: "https://git.marcuschiu.com/thoughts/?slug=2025-07-09--Thoughts-on-Praise", link: "https://git.marcuschiu.com/thoughts/?slug=2025-07-09--Thoughts-on-Praise", tags: ["meditation guide","praise philosophy","inner health","spontaneous joy","religious doctrine","Christian theology","joyful expression","praise as communication","heaven concept","worship songs"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-08-20T22:46:51.914-05:00", id: "icVxxvlUiLE",
    desc: "talk to yourself instead of listening to yourself" },

  { type: "quote", date: "2026-08-20T20:42:48.459-05:00",
    quote: "Humble yourself before the Lord, lest the Lord humbles you" },

  { type: "youtube", date: "2026-08-20T09:59:51.005-05:00", id: "_Ge7Mp73whQ" },

  { type: "quote", date: "2026-08-19T14:41:28.123-05:00",
    quote: "The reason we create porn is because we think Christ sucks. Pornography has become a way of defiling Christian and American culture", author: "The Father of Pornography" },

  { type: "youtube", date: "2026-08-19T12:07:12.100-05:00", id: "_Ge7Mp73whQ" },

  { type: "youtube", date: "2026-08-18T18:22:23.776-05:00", id: "Jmx7xibykW0" },

  { type: "quote", date: "2026-08-17T15:11:05.964-05:00",
    quote: "If you have the Word without the Spirit, you dry up, if you have the Spirit without the Word, you blow up, but if you have the Spirit and the Word you grow up", author: "Old Teacher" },

  { type: "image", date: "2026-08-17T15:04:52.855-05:00", file: "2026-08-17T15:04:52.855-05:00.png",
    tags: ["rabbits fighting","bunny play","two rabbits","jumping rabbits","animal interaction","wildlife","outdoor","grass field","furry animals","rabbit wrestling"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-17T15:04:52.800-05:00", file: "2026-08-17T15:04:52.800-05:00.png",
    tags: ["anime tshirts","folded shirts","store display","South Korea","fashion retail","character prints","stacked clothing","tshirt collection","anime merchandise","clothing shelf"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-17T15:04:52.710-05:00", file: "2026-08-17T15:04:52.710-05:00.png",
    tags: ["grocery store","coupon machine","SmartSource","Low VIP","Save Now","Yogos","coupons","grocery aisle","store display","cartoon characters"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-17T13:32:08.834-05:00",
    quote: "For Augustine, the fundamental question of your life isn't merely “What do you believe?” but also “What do you love most?”" },

  { type: "quote", date: "2026-08-17T11:45:39.211-05:00",
    quote: "Basic Instructions Before Leaving Earth (BIBLE)" },

  { type: "quote", date: "2026-08-16T11:01:35.502-05:00",
    quote: "heaven and hell are both filled with people that don't feel like they belong there" },

  { type: "youtube", date: "2026-08-12T12:37:16.643-05:00", id: "HOcWObhlULI" },

  { type: "quote", date: "2026-08-12T08:12:46.807-05:00",
    quote: "The Journey is the Destination" },

  { type: "image", date: "2026-08-11T16:11:22.811-05:00", file: "2026-08-11T16:11:22.811-05:00.png",
    tags: ["github pull request","codebase refactor","commit statistics","file changes","merge request","code review","software development","version control","git","open source"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-11T16:11:22.742-05:00", file: "2026-08-11T16:11:22.742-05:00.png",
    tags: ["YouTube channel","fireplace video","10 hours","156M views","estimated revenue","$1.248M","subscriber count","108K subscribers","video analytics","YouTube analytics"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-08-11T01:09:22.747-05:00", id: "LREwy3BzEW4" },

  { type: "image", date: "2026-08-10T22:59:24.972-05:00", file: "2026-08-10T22:59:24.972-05:00.webp",
    tags: ["poetry","love poem","relationship questions","emotional vulnerability","romantic inquiry","intimate communication","heartfelt questions","personal connection","trust in relationships","hopeful longing"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:59:17.630-05:00", file: "2026-08-10T22:59:17.630-05:00.webp",
    tags: ["data space","latent space","encoder","decoder","manifold","low-density region","high-density region","interpolation","extrapolation","R^n"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:59:17.612-05:00", file: "2026-08-10T22:59:17.612-05:00.webp",
    tags: ["harper's index","wikipedia edit count","ship of theseus","wiki article changes","philosophy topic","encyclopedia entry","content evolution","editorial history","harper's magazine","information update"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:59:17.592-05:00", file: "2026-08-10T22:59:17.592-05:00.webp",
    tags: ["social media post","twitter","question","answer","writing advice","sad child","anonymous","user interaction","follow button","notes count"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:59:17.565-05:00", file: "2026-08-10T22:59:17.565-05:00.webp",
    tags: ["relationship types","line art","hand-drawn","friendship","family","romance","therapist","dog","de recat","one night stand"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:32.067-05:00", file: "2026-08-10T22:58:32.067-05:00.webp",
    tags: ["pink bowl","beige liquid","text overlay","coffee","milkshake","text 'You owe me nothing'","striped cloth background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:32.044-05:00", file: "2026-08-10T22:58:32.044-05:00.webp",
    tags: ["handwritten text","blue background","encouraging message","small wins","pride","positive affirmation","personal note","inspirational quote","supportive words","written words"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:32.028-05:00", file: "2026-08-10T22:58:32.028-05:00.webp",
    tags: ["fishing illustration","uncertainty concept","daily perseverance","black and white drawing","text overlay","motivational quote","person in hat","water scene","rewards uncertain","The 5 Types of Wealth"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:32.006-05:00", file: "2026-08-10T22:58:32.006-05:00.webp",
    tags: ["person wearing jeans","gold ring","Adidas sneakers","black handbag","quote text","door step","text overlay","fashion accessory","casual outfit","text on image"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.990-05:00", file: "2026-08-10T22:58:31.990-05:00.webp",
    tags: ["quote","leonardo da vinci","accomplishment","active mindset","inspirational","text on paper","quote attribution","motivational","philosophy","quote about success"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.974-05:00", file: "2026-08-10T22:58:31.974-05:00.webp",
    tags: ["impulsive thoughts","intrusive thoughts","thought comparison","mental health","cognitive behavior","thought patterns","values alignment","distressing thoughts","compulsive behaviors","thought disorder"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.953-05:00", file: "2026-08-10T22:58:31.953-05:00.webp",
    tags: ["page number 94","text excerpt","maturity definition","childhood seriousness","play seriousness","book page","printed text","page 94","text content","literary quote"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.938-05:00", file: "2026-08-10T22:58:31.938-05:00.webp",
    tags: ["quote","text","inspirational phrase","English language","motivational message"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.923-05:00", file: "2026-08-10T22:58:31.923-05:00.webp",
    tags: ["school bus","train","railroad tracks","collision","text overlay","planned plans","wife plans","comedy meme","transportation","vehicle crash"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.905-05:00", file: "2026-08-10T22:58:31.905-05:00.webp",
    tags: ["bookstore interior","woman browsing books","music album display","bookshelf","CD collection","text overlay","social media post","follow button","heart icon","comment icon"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.888-05:00", file: "2026-08-10T22:58:31.888-05:00.webp",
    tags: ["text message","Christmas question","mom message","video call","podium","business debate","investor","Anduril","Jason Calacanis","Palmer Luckey"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.873-05:00", file: "2026-08-10T22:58:31.873-05:00.webp",
    tags: ["ML engineer workspace","computer monitors","brain scan visualization","desk setup","office environment"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.855-05:00", file: "2026-08-10T22:58:31.855-05:00.webp",
    tags: ["two cats","sleeping cats","kitten","cute cats","bed","pillow","text overlay","always","here for you","plaid blanket"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.838-05:00", file: "2026-08-10T22:58:31.838-05:00.webp",
    tags: ["Simpsons characters","Homer Simpson","Marge Simpson","sign with text","marriage","chicken","cartoon","house interior","leaf symbol","wedding vows"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.797-05:00", file: "2026-08-10T22:58:31.797-05:00.webp",
    tags: ["Java programming","C++ programming","memory management","recycling","robot characters","coding humor","software development","garbage collection","memory ball","system32 comics"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.782-05:00", file: "2026-08-10T22:58:31.782-05:00.webp",
    tags: ["emotional embrace","romantic dialogue","love quote","film still","couple hug","intimate moment","movie scene","text overlay","character interaction","cinematic dialogue"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.765-05:00", file: "2026-08-10T22:58:31.765-05:00.webp",
    tags: ["parent child relationship","cornfield","man and girl","text quote","outdoor scene","family moment","adult and child","sunset lighting","vehicle","field landscape"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.745-05:00", file: "2026-08-10T22:58:31.745-05:00.webp",
    tags: ["phone search","cuda 12.1","technical queries","relationship humor","search results","woman looking sad","man in bathroom","search bar","computer graphics","meme"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.727-05:00", file: "2026-08-10T22:58:31.727-05:00.webp",
    tags: ["ipod advertisement","music player","1000 songs","cd quality","portable mp3 player","earphones","cumbaya song","menu button","ultra portable","6.5 ounce"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.711-05:00", file: "2026-08-10T22:58:31.711-05:00.webp",
    tags: ["quote","Franz Kafka","life metaphor","costume party","shame","real face","text image","philosophical quote","literary quote","text on white background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.698-05:00", file: "2026-08-10T22:58:31.698-05:00.webp",
    tags: ["social media post","snore audio","Spotify","40000 listeners","wife","apnea","humor","relationship","tweet","DaveApnea"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.682-05:00", file: "2026-08-10T22:58:31.682-05:00.webp",
    tags: ["piano","speech bubbles","cartoon","people","music","conversation","man standing","man sitting","piano bench","stop"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.664-05:00", file: "2026-08-10T22:58:31.664-05:00.webp",
    tags: ["human face","text overlay","monochrome","close-up","eyes","grainy texture","obsession discipline","dark tones","minimalist","textured background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.647-05:00", file: "2026-08-10T22:58:31.647-05:00.webp",
    tags: ["twitter post","scott hanselman","https ssl","ssl security","private conversation","satan","tweetlogix"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.630-05:00", file: "2026-08-10T22:58:31.630-05:00.webp",
    tags: ["handwritten text","positive affirmations","motivational quotes","reading direction instruction","mental health","self-improvement","mindfulness","emotional well-being","personal growth","inspirational writing"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.609-05:00", file: "2026-08-10T22:58:31.609-05:00.webp",
    tags: ["text quote","question","habits","cowardice","laziness","courage","inventive reason"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.597-05:00", file: "2026-08-10T22:58:31.597-05:00.webp",
    tags: ["black and white photograph","man speaking","text overlay","philosophical quote","outdoor setting","hand gesture","bearded man","shirt","grass background","quote about experience"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.578-05:00", file: "2026-08-10T22:58:31.578-05:00.webp",
    tags: ["woman with blonde hair","text overlay","self empowerment","confident expression","two-panel image","situational resilience","positive affirmation","smiling face","indoor setting","spoken word"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.537-05:00", file: "2026-08-10T22:58:31.537-05:00.webp",
    tags: ["rainy day","umbrella","child","duck","puddle","illustration","cartoon","yellow umbrella","small moments","water droplets"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.519-05:00", file: "2026-08-10T22:58:31.519-05:00.webp",
    tags: ["pokémon","squirtle","meme","split image","bawling","balling","sunglasses","tears","humor","contrasting emotions"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.504-05:00", file: "2026-08-10T22:58:31.504-05:00.webp",
    tags: ["bedtime routine","early morning wake up","real food","long walks","obsessive focus","old books","gossip avoidance","minimal social circle","life philosophy","confusing lifestyle"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.486-05:00", file: "2026-08-10T22:58:31.486-05:00.webp",
    tags: ["fun scale","outdoor activities","skiing","climbing","bear encounter","type 1 fun","type 2 fun","type 3 fun","retrospective fun","storytelling"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.469-05:00", file: "2026-08-10T22:58:31.469-05:00.webp",
    tags: ["panda character","text overlay","cartoon animation","kung fu panda","quote","screen capture","film still","animated movie","character portrait","spoken dialogue"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.450-05:00", file: "2026-08-10T22:58:31.450-05:00.webp",
    tags: ["text message conversation","love language discussion","physical touch","manipulation","heart emoji","8:31 pm timestamp","8:44 pm timestamp","8:45 pm timestamp","mobile chat interface","digital communication"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.433-05:00", file: "2026-08-10T22:58:31.433-05:00.webp",
    tags: ["cat and dog interaction","white dog","orange cat","wooden chair","home interior","pet behavior","feline and canine","domestic animals","kitten","puppy"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.416-05:00", file: "2026-08-10T22:58:31.416-05:00.webp",
    tags: ["text message","mental health","anxiety","depression","panic attack","note","Alicia Cook","screenshot","personal note","emotional distress"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.399-05:00", file: "2026-08-10T22:58:31.399-05:00.webp",
    tags: ["book page","text excerpt","quote","love definition","heat metaphor","grace state","imagination role","irrational love","person presence","need explanation"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.380-05:00", file: "2026-08-10T22:58:31.380-05:00.webp",
    tags: ["body awareness","emotional connection","organic speech","handwritten text","silhouette drawing","blue bubbles","slow processing","unplanned communication","physical presence","mind-body connection"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.364-05:00", file: "2026-08-10T22:58:31.364-05:00.webp",
    tags: ["space rocket launch","rural farm house","blue pickup truck","cornfield","night sky with stars","cloud formations","galaxy view","wooden barn","agricultural landscape","dreamy surrealism"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.321-05:00", file: "2026-08-10T22:58:31.321-05:00.webp",
    tags: ["elderly man","sunglasses","black shirt","yellow dresser","text overlay","trees","office setting","gray hair","chair","text about trees"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.305-05:00", file: "2026-08-10T22:58:31.305-05:00.webp",
    tags: ["social media post","TikTok","scrolling","searching","question","user comment","views","likes","comments","digital content"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-10T22:58:31.290-05:00", file: "2026-08-10T22:58:31.290-05:00.webp",
    tags: ["man in suit","hands on head","text overlay","reddit","meme","frustration","political figure","courtroom setting","Obama","surreal humor"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-10T13:39:35.097-05:00",
    quote: "I hope you heal from all the things you don’t talk about" },

  { type: "quote", date: "2026-08-10T13:38:35.039-05:00",
    quote: "The most precious light is the one that shines in a dark place" },

  { type: "youtube", date: "2026-08-10T05:44:27.817-05:00", id: "WYQgdfa6KJY" },

  { type: "image", date: "2026-08-08T22:41:25.611-05:00", file: "2026-08-08T22:41:25.611-05:00.png",
    tags: ["solar system","gravity visualization","spacetime curvature","planetary orbits","sun gravitational effect","scientific illustration","cosmic phenomena","astronomy diagram","relativity concept","space physics"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-07T21:25:17.406-05:00",
    quote: "To love the LORD: it's when I wanna go left, my fear of the LORD makes me go right" },

  { type: "quote", date: "2026-08-07T14:49:16.843-05:00",
    quote: "Indians are always in a hurry yet never on time", author: "said by an Indian" },

  { type: "youtube", date: "2026-08-07T13:30:01.129-05:00", id: "9lY4j-Y1Sdg" },

  { type: "quote", date: "2026-08-06T14:22:42.804-05:00",
    quote: "profession of faith vs possession of faith" },

  { type: "image", date: "2026-08-06T14:11:47.585-05:00", file: "2026-08-06T14:11:47.585-05:00.png",
    tags: ["book page","text quote","philosophical quote","life advice","quote about leaving","paper texture","printed text","book interior","page corner","book text"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:11:33.600-05:00", file: "2026-08-06T14:11:33.600-05:00.webp",
    tags: ["man holding microphone","outdoor street scene","trees","bridge","people walking","urban environment","hoodie","text overlay","London landmark","public space"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:11:20.497-05:00", file: "2026-08-06T14:11:20.497-05:00.webp",
    tags: ["color circles","fingerprint patterns","emotions experience","emotions identity","text design","minimalist art","color psychology","visual metaphor","four colors","circular shapes"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:11:08.743-05:00", file: "2026-08-06T14:11:08.743-05:00.webp",
    tags: ["computer room","electronic equipment","circuit boards","wiring","control panel","technical workspace","industrial machinery","electrical components","data center","vintage technology"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:10:58.066-05:00", file: "2026-08-06T14:10:58.066-05:00.webp",
    tags: ["Spotify billboard","urban cityscape","large digital advertisement","remote work","city street","office building","pedestrians","glass skyscrapers","Spotify logo","public messaging"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:10:47.797-05:00", file: "2026-08-06T14:10:47.797-05:00.webp",
    tags: ["bed","cat","woman","phone","text message","sleeping","blue blanket","meme","thoughts","sadness"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:10:36.993-05:00", file: "2026-08-06T14:10:36.993-05:00.webp",
    tags: ["mathematics landscape","algebraic geometry","numerical analysis","harmonic analysis","differential topology","combinatorial group theory","quantum cohomology","modern mathematics","cartoon","mountain peaks"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:10:24.394-05:00", file: "2026-08-06T14:10:24.394-05:00.webp",
    tags: ["muscle cross-section","MRI scan","triathlete","sedentary man","quadriceps","adipose tissue","age comparison","medical imaging","anatomy","muscle density"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:10:08.353-05:00", file: "2026-08-06T14:10:08.353-05:00.webp",
    tags: ["night scene","silhouettes","road","text overlay","couple","walking","car","bridge","back view","romantic"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:09:58.455-05:00", file: "2026-08-06T14:09:58.455-05:00.webp",
    tags: ["missing poster","cat","text","photograph","black and white","collage","cat collar","emotional expression","missing person","you so much"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:09:46.363-05:00", file: "2026-08-06T14:09:46.363-05:00.webp",
    tags: ["two cats","sunlight through window","stained glass window","cat on rug","indoor setting","warm lighting","text overlay","cat sitting","home interior","cat and cat"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T14:09:35.245-05:00", file: "2026-08-06T14:09:35.245-05:00.webp",
    tags: ["hummingbird","flower","nectar","relaxing","bird","nature","bloom","insect","animal","photography"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T13:56:16.706-05:00", file: "2026-08-06T13:56:16.706-05:00.webp",
    tags: ["space station","flying saucer","red cloak","clouds","computer monitor","large window","astronaut","cosmic background","ancient architecture","science fiction"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T13:56:01.462-05:00", file: "2026-08-06T13:56:01.462-05:00.webp",
    desc: "\"I love you\" in Kazakh is \"Men seni zhaksy koremin\" which means \"I see you clearly\"", tags: ["Kazakh culture","sheep herding","horse","mountain landscape","text overlay","Kazakh language","friendship","love","text translation","grassland"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T13:55:51.172-05:00", file: "2026-08-06T13:55:51.172-05:00.webp",
    tags: ["Twitter tweet","deleted tweet","social media","Tinder","Grindr","dating apps","gay lifestyle","public image","messaging","love"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-08-06T13:55:40.461-05:00", file: "2026-08-06T13:55:40.461-05:00.webp",
    tags: ["skeleton holding cat","dead inside","sick of life","cat lover","meme","four panel comic","skull and cat","emotional support cat","dark humor","cat and skeleton"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-06T01:05:24.754-05:00",
    quote: "We live in an age that demands apology for greatness" },

  { type: "image", date: "2026-08-05T12:07:23.373-05:00", file: "2026-08-05T12:07:23.373-05:00.webp",
    desc: "If you want to go the fastest, go alone. If you want to go the farthest, go with company.", tags: ["panda","dragon","journey","destination","company","bamboo","mountain","water","fence","black and white"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-08-05T12:00:55.251-05:00",
    quote: "Trust in the LORD with all your heart;\r\ndo not depend on your own understanding.\r\nSeek his will in all you do,\r\nand he will show you which path to take.", author: "Proverbs 3:5–6 (NLT)" },

  { type: "image", date: "2026-08-04T22:33:53.228-05:00", file: "2026-08-04T22:33:53.228-05:00.png",
    link: "https://share.google/x5wVsF7jthIiGgnB5", tags: ["chipotle mexican grill review","1 star review","gold coin payment","employee mistake","remake order denial","customer complaint","restaurant service issue","owner accountability","pay it forward","food service rating"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-30T00:30:28.361-05:00",
    quote: "Don't cry cause its over. Smile cause it happened" },

  { type: "image", date: "2026-07-29T14:26:09.176-05:00", file: "2026-07-29T14:26:09.176-05:00.jpeg",
    tags: ["movie poster","Eternal Sunshine of the Spotless Mind","two people","blue hair","yellow grid background","clouds","coat","boots","hat","scarf"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-29T09:37:07.817-05:00",
    quote: "Don't you know that when you sleep with someone, your body makes a promise, whether you do or not?", author: "Vanilla Sky" },

  { type: "youtube", date: "2026-07-27T22:16:53.827-05:00", id: "ZhL2LJ4CpsU" },

  { type: "quote", date: "2026-07-27T14:10:19.026-05:00",
    quote: "Mercy and truth have met together; righteousness and peace have kissed.", author: "Psalm 85:10 (NKJV)" },

  { type: "quote", date: "2026-07-27T10:14:10.656-05:00",
    quote: "We don't go to counseling because our marriage is failing; we go because our marriage matters", author: "A Helpful Mindset" },

  { type: "quote", date: "2026-07-27T09:49:22.516-05:00",
    quote: "Everything that comes from you, goes back to you", author: "Paul Washer" },

  { type: "image", date: "2026-07-27T00:09:51.556-05:00", file: "2026-07-27T00:09:51.556-05:00.png",
    desc: "made matcha macarons with butter cream filling!", tags: ["green macaron","hand holding macaron","macaron filling","macaron shells","plastic container","white surface","food photography","dessert","confectionery","mochi-like filling"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-26T21:59:26.825-05:00", file: "2026-07-26T21:59:26.825-05:00.png",
    tags: ["batman costume","pregnant woman","subway train","experiment","seat offering","public transportation","social experiment","passengers","urban setting","costume wearer"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-24T03:51:46.500-05:00",
    quote: "relationship advice: under-promise, over-deliver" },

  { type: "image", date: "2026-07-24T01:17:44.967-05:00", file: "2026-07-24T01:17:44.967-05:00.png",
    tags: ["pixel art","dinosaur","wishes","comedy","text bubbles","cactus","fireworks","Gary","thousand wishes","cartoon"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-22T12:05:06.290-05:00", file: "2026-07-22T12:05:06.290-05:00.png",
    tags: ["diary entry","Leo Tolstoy","1851","January 25","love","party","horse purchase","Russian literature"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-22T12:04:54.238-05:00", file: "2026-07-22T12:04:54.238-05:00.png" },

  { type: "youtube", date: "2026-07-21T00:57:05.329-05:00", id: "pUb3mJhv_TU" },

  { type: "quote", date: "2026-07-20T12:37:39.511-05:00",
    quote: "Mental pain is less dramatic than physical pain, but it is more common and also more hard to bear. The frequent attempt to conceal mental pain increases the burden: it is easier to say “my tooth is aching” than to say “my heart is broken.”", author: "C.S. Lewis" },

  { type: "quote", date: "2026-07-20T12:31:41.127-05:00",
    quote: "If you want to go fast, go alone. If you want to go far, go together" },

  { type: "quote", date: "2026-07-20T00:19:46.035-05:00",
    quote: "i'm sorry" },

  { type: "image", date: "2026-07-19T23:18:14.259-05:00", file: "2026-07-19T23:18:14.259-05:00.jpeg",
    tags: ["corsair vengeance dd5","ddr5 ram","128gb memory","6400mhz","computer hardware","memory module","yellow packaging","price tag","retail display","computer parts"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-19T23:17:00.543-05:00", file: "2026-07-19T23:17:00.543-05:00.jpeg",
    tags: ["login options","social media login","app login buttons","digital authentication","user interface","screen capture","computer monitor","login with mom","login with PDF","login with calculator"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-18T22:40:38.760-05:00", file: "2026-07-18T22:40:38.760-05:00.webp",
    tags: ["Pokémon card","Eevee GX","Ascension-DNA","Joy Maker GX","collectible card","card price tag","$160","holographic card","card shop","card display"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-18T22:40:25.024-05:00", file: "2026-07-18T22:40:25.024-05:00.jpeg",
    tags: ["historic building","city street","architectural details","pedestrians crossing","sunny day","urban intersection","stone facade","arched windows","British Empire Building","street signs"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-15T23:08:30.583-05:00",
    quote: "For now we see only a reflection as in a mirror; then we shall see face to face. Now I know in part; then I shall know fully, even as I am fully known.", author: "1 Corinthians 13:12" },

  { type: "image", date: "2026-07-15T14:51:41.815-05:00", file: "2026-07-15T14:51:41.815-05:00.png",
    desc: "I really loved you. There was always a small hope, deep inside me, that we'd end up together... but we never did.\nI don't want to let you go, I really don't. But I have to, I would be too lucky, you deserved better.\nThere's still this \"why?\" inside me, but I have let go for your happiness. \nStay happy, my love.", tags: ["painting","bench","two people","conversation","text overlay","man","woman","sadness","breakup","grass"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-15T14:44:40.847-05:00", file: "2026-07-15T14:44:40.847-05:00.jpeg",
    desc: "my first batch of cookies - crisped edges, chewy middle 🤤 - matcha white chocolate macadamia nut cookies", tags: ["green dumplings","aluminum foil tray","hand holding tray","round food items","baked goods","homemade food","food preparation","foil-lined baking sheet","dark green balls","food photography"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-15T14:24:08.521-05:00", file: "2026-07-15T14:24:08.521-05:00.png",
    tags: ["sketch drawing","coffee table book","social gathering","handwritten text","group illustration","monochrome art","conversation theme","people interaction","artbook","social media post"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-15T14:20:34.220-05:00",
    quote: "dress for beauty not for lust" },

  { type: "quote", date: "2026-07-14T15:39:07.818-05:00",
    quote: "be grateful when there's an opportunity to help someone" },

  { type: "image", date: "2026-07-14T14:23:59.205-05:00", file: "2026-07-14T14:23:59.205-05:00.webp",
    tags: ["cartoon dog","glasses","laptop","coffee cup","text overlay","work focus","sweat drops","relaxed expression","minimalist art","beige background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:23:44.555-05:00", file: "2026-07-14T14:23:44.555-05:00.webp",
    tags: ["alphabet with cats","cat lettering","hand-drawn alphabet","cat illustrations","grid paper","uppercase letters","cat faces","letter A to Z","cute cats","cat alphabet"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:23:30.099-05:00", file: "2026-07-14T14:23:30.099-05:00.webp",
    tags: ["love quote","waiting metaphor","lover's identity","punctuality","relationship philosophy"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:22:34.061-05:00", file: "2026-07-14T14:22:34.061-05:00.webp",
    tags: ["beach","golden gate bridge","sunset","people","sand","ocean","fog","hiking","coastal","california"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:18:29.083-05:00", file: "2026-07-14T14:18:29.083-05:00.webp",
    tags: ["dog","cat","flower bouquet","puppy","kitten","sidewalk","grass","outdoor","gift","bouquet"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:18:17.548-05:00", file: "2026-07-14T14:18:17.548-05:00.webp",
    tags: ["love quote","relationship advice","friendship definition","family definition","romance definition","mirroring metaphor","light metaphor","gentle work","steadfast work","life work"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:17:42.339-05:00", file: "2026-07-14T14:17:42.339-05:00.png",
    tags: ["modern lounge","striped sofas","colorful cushions","industrial chandelier","interior design","high ceiling","bar area","decorative lighting","multi-level space","stone feature"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-14T14:17:16.409-05:00", file: "2026-07-14T14:17:16.409-05:00.webp",
    tags: ["friendship letter","personal note","day 6","written message","supportive message","book page","social media post","morganwallen","original audio","saved content"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-14T13:55:07.747-05:00",
    quote: "a guilty conscience is a gift to a non-repentant mind" },

  { type: "quote", date: "2026-07-13T19:25:40.385-05:00",
    quote: "I really want to know who he knows", author: "Someone to a faithful person" },

  { type: "quote", date: "2026-07-13T19:21:50.388-05:00",
    quote: "He's not leading a service, he's worshipping a Savior.", author: "Someone to a Pastor" },

  { type: "quote", date: "2026-07-12T23:40:28.359-05:00",
    quote: "mad midnight moments" },

  { type: "quote", date: "2026-07-08T16:34:07.836-05:00",
    quote: "what's better than having all the answers, is peace that surpasses all understanding" },

  { type: "image", date: "2026-07-08T01:59:40.059-05:00", file: "2026-07-08T01:59:40.059-05:00.jpeg",
    desc: "John Owen", link: "https://www.thechristianexplorer.org/post/2018/11/01/john-owen-fortitude-in-suffering", tags: ["portrait of isaac newton","17th century portrait","baroque style","long curly hair","black cap","white collar","historical figure","scientific figure","oil painting","dark background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-08T00:53:28.456-05:00", file: "2026-07-08T00:53:28.456-05:00.jpg",
    desc: "so shall i be helpful at the cost of happiness", tags: ["robot","wild robot","lupita nyong'o","dreamworks","animated movie","theater release","nature background","large eyes","robot hand","coming soon"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-07T01:37:26.163-05:00", file: "2026-07-07T01:37:26.163-05:00.webp",
    tags: ["grief","absence","emotional pain","missing someone","personal reflection","heartache","loneliness","memory","sadness","loss"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-05T22:17:01.804-05:00", file: "2026-07-05T22:17:01.804-05:00.webp",
    tags: ["poetry","kindness","Naomi Shihab Nye","1952","poem","literature","poetic imagery","emotional depth","sorrow","desolate landscape"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-05T00:00:01.996-05:00", file: "2026-07-05T00:00:01.996-05:00.png",
    tags: ["twitter post","student loan","college degree","business expense","ceo","private jet","yacht","social media","tweet","financial inequality"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-04T13:36:56.890-05:00", file: "2026-07-04T13:36:56.890-05:00.png",
    desc: "The Bible Visualized", link: "https://git.marcuschiu.com/bible-graph/", tags: ["network visualization","biblical references","data mapping","interactive dashboard","knowledge garden","graph theory","node connections","color-coded nodes","digital art","information architecture"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-03T02:31:07.032-05:00",
    quote: "instead of writing code, we end up writing prompts" },

  { type: "image", date: "2026-07-02T19:20:54.108-05:00", file: "2026-07-02T19:20:54.108-05:00.jpg",
    desc: "First page of the Treaty of Paris in 1783, which forced Britain to recognize the United States as a country \"In the name of the most holy and undivided Trinity\"", tags: ["historical document","handwritten text","religious text","trinity reference","legal document","old paper","duplicate","scripture reference","antique manuscript","18th century"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-07-02T04:35:51.826-05:00", file: "2026-07-02T04:35:51.826-05:00.jpg",
    tags: ["chef Gordon Ramsay","kitchen scene","LinkedIn","comparison","reality vs LinkedIn","yelling","team standards","uncompromising excellence","chef uniform","professional demeanor"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-07-01T14:34:50.961-05:00",
    quote: "cain killed his brother because he was able.... lol", desc: "his brother's name was Able" },

  { type: "image", date: "2026-06-30T17:00:14.964-05:00", file: "2026-06-30T17:00:14.964-05:00.webp",
    tags: ["monopoly board game","income generation","financial behavior","economic critique","social commentary","game strategy","wealth inequality","capitalism critique","lifestyle critique","monopoly rules"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-06-30T01:22:24.475-05:00",
    quote: "Trying to find the one big answer to the problem of living, is like trying to eat one big meal so you never have to worry about being hungry again.", author: "Harold Kushner" },

  { type: "image", date: "2026-06-29T19:35:08.286-05:00", file: "2026-06-29T19:35:08.286-05:00.webp",
    tags: ["subway interior","woman with headscarf","text overlay","train delay","passenger seating","advertisement poster","lukewarm coffee","slow driver","dreams rotting","wrong direction"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-06-28T20:06:03.203-05:00",
    quote: "sometimes strangers are friends who haven't met yet", desc: "every friend was once a stranger" },

  { type: "image", date: "2026-06-28T19:39:13.984-05:00", file: "2026-06-28T19:39:13.984-05:00.png",
    desc: "Stardust Knowledge Garden", link: "https://git.marcuschiu.com/var-log/", tags: ["knowledge garden","computer network visualization","node graph","wiki page","stanford classes","subpages","artificial intelligence","computer architecture","data science","software development"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-27T01:19:36.233-05:00", file: "2026-06-27T01:19:36.233-05:00.webp",
    tags: ["health habits","wellness practices","self care","mindful living","positive lifestyle","natural remedies","emotional health","physical health","mind body connection","healthy living"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-27T01:16:13.502-05:00", file: "2026-06-27T01:16:13.502-05:00.webp",
    tags: ["quote","life philosophy","courage","text image","inspirational text"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-25T12:45:10.334-05:00", file: "2026-06-25T12:45:10.334-05:00.webp",
    tags: ["Marriage Advice","1886","Jane Wells","compromise","friendship","book page","historical text","family values","children","text excerpt"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-25T12:36:58.060-05:00", file: "2026-06-25T12:36:58.060-05:00.jpeg",
    tags: ["book stack","stacked books","bookshelf","reading material","non-fiction books","book collection","book titles","literary works","educational books","book display"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-25T12:35:55.413-05:00", file: "2026-06-25T12:35:55.413-05:00.webp",
    tags: ["Kafka","Dostoevsky","comparison","literary","loneliness","text","portrait","black background","text overlay","contrast"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-25T12:31:52.827-05:00", file: "2026-06-25T12:31:52.827-05:00.jpg",
    tags: ["mountains","clouds","water","monochrome","landscape","nature","sky","horizon","dramatic","silhouette"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-24T18:00:46.900-05:00", file: "2026-06-24T18:00:46.900-05:00.png",
    tags: ["poetry book cover","minimalist design","woman sitting","window with curtains","soft lighting","text overlay","black and white photography","book title 'to be seen'","author name 'BRIANORA'","poems theme"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-24T18:00:23.779-05:00", file: "2026-06-24T18:00:23.779-05:00.jpeg",
    desc: "NOT AI", tags: ["blue rooster sculpture","outdoor sculpture","public art","stone building background","sunny day","shadow","large bird statue","art installation","modern art","urban environment"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-23T20:33:46.412-05:00", file: "2026-06-23T20:33:46.412-05:00.webp",
    tags: ["illusion","platonic","romantic","free choice","cow","text labels","relationship concepts","visual metaphor","color-coded sections","choice illusion"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-23T20:33:21.966-05:00", file: "2026-06-23T20:33:21.966-05:00.webp",
    tags: ["Instagram post","handwritten text","quote","social media","saved content","relationship","memories","core memories","random hangouts","people"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-23T20:21:41.905-05:00", file: "2026-06-23T20:21:41.905-05:00.jpeg",
    link: "https://git.marcuschiu.com/thoughts/article.html#2026-06-23--What-is-Beauty%3F", tags: ["watercolor","iris flowers","text overlay","abstract background","artistic illustration","beauty theme","golden frame","purple irises","floral design","cursive typography"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-23T01:13:04.088-05:00", file: "2026-06-23T01:13:04.088-05:00.jpeg",
    desc: "HK street market", tags: ["street market","t-shirts","souvenirs","urban alley","hong kong","shopping","banners","bags","tents","buildings"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-22T12:25:10.643-05:00", file: "2026-06-22T12:25:10.643-05:00.webp",
    tags: ["tiramisu","dessert","layered cake","watercolor","food illustration","cocoa powder","mascarpone","sugar dusting","square shape","text overlay"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-22T12:24:38.329-05:00", file: "2026-06-22T12:24:38.329-05:00.webp",
    desc: "\"You are the average of the five people you spend the most time with\" is only true before the internet. Now it's the average of the content you expose your mind to.", tags: ["text","quote","self-improvement","personal development","mindset","content consumption","influence","growth","inspiration","life advice"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-22T12:23:20.805-05:00", file: "2026-06-22T12:23:20.805-05:00.webp",
    tags: ["quote","text","underlined_text","English_language","inspirational_phrase","personal_growth","relationship","unexplored_self","typography","quote_image"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-22T12:22:48.361-05:00", file: "2026-06-22T12:22:48.361-05:00.webp",
    tags: ["bad dream","meme","text bubble","woman","man","sleeping","phone","night","cartoon","sarcasm"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-22T12:22:27.344-05:00", file: "2026-06-22T12:22:27.344-05:00.webp",
    tags: ["text","humor","pickup line","solipsism","conversation","friendship","philosophy","imagination","speechless","text message"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-19T21:09:14.038-05:00", file: "2026-06-19T21:09:14.038-05:00.jpeg",
    tags: ["Pokémon socks","Charmander","Pikachu","car interior","socks","anime","fashion socks","gray sock","orange sock","lunchbox design"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-19T21:09:06.112-05:00", file: "2026-06-19T21:09:06.112-05:00.jpeg",
    tags: ["Pokémon","Kung Fu Tea","Happy Holidays","red fabric","green Pokémon character","car interior","ESRB rating","plastic cup","Nintendo Switch","collectible item"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-19T21:08:55.857-05:00", file: "2026-06-19T21:08:55.857-05:00.jpeg",
    tags: ["cafe","branded interior","brick wall","kung fu tea","tables and chairs","digital menu boards","red ceiling","yogurt series poster","chess board","gaming board"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-19T14:19:37.649-05:00", file: "2026-06-19T14:19:37.649-05:00.webp",
    desc: "dog at home", tags: ["gas station","dog","sleeping","blanket","pillow","Shell","OSÓRIOS","#MB","fuel pump","pet"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-17T23:24:14.513-05:00", file: "2026-06-17T23:24:14.513-05:00.webp",
    tags: ["medieval knight","armor","cell phone","text message","prophecy","betrayal","dark sky","purple clouds","meme","digital communication"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-17T23:23:20.885-05:00", file: "2026-06-17T23:23:20.885-05:00.webp",
    tags: ["painting","couple","kissing","abstract","dark tones","indoor setting","blue tones","art","emotion","intimacy"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-06-16T21:28:52.418-05:00",
    quote: "When you copy from one source it's plagiarism. But when you copy from multiple sources it's research." },

  { type: "image", date: "2026-06-16T21:26:38.696-05:00", file: "2026-06-16T21:26:38.696-05:00.jpg",
    tags: ["modern architecture","conical structure","reflective surface","blue sky","clouds","urban landmark","metallic material","tall building","abstract design","geometric pattern"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-14T13:11:25.558-05:00", file: "2026-06-14T13:11:25.558-05:00.jpg",
    tags: ["night sky","stars","aurora","mountains","lake","city lights","clouds","sunset","landscape","celestial phenomenon"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-06-14T11:27:18.628-05:00",
    quote: "The question in love isn't whether I want this person, but more of whether you want to know this person" },

  { type: "image", date: "2026-06-13T22:22:05.436-05:00", file: "2026-06-13T22:22:05.436-05:00.webp",
    tags: ["advertising billboard","Claude","Keep thinking","man sitting","subway station","brown background","digital display","text overlay","thoughtful pose","modern interior"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-06-12T13:36:05.937-05:00",
    quote: "The most intelligent men, like the strongest, find their happiness where others would find only disaster: in the labyrinth, in being hard with themselves and with others, in effort; their delight is in self-mastery; in them asceticism becomes second nature, a necessity, an instinct. They regard a difficult task as a privilege; it is to them a recreation to play with burdens that would crush all others.", desc: "a view under the sun" },

  { type: "audio", date: "2026-06-12T13:22:07.684-05:00", file: "2026-06-12T13:22:07.684-05:00.mp3",
    title: "Charli XCX - Forever", link: "https://www.youtube.com/watch?v=TbJE-KVZvTA", poster: "2026-06-12T13:22:07.684-05:00-poster.jpeg", tags: ["love","suicide","car","dive","blue","feelings","grow","ghost","forever","december"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T13:18:24.248-05:00", file: "2026-06-12T13:18:24.248-05:00.webp",
    tags: ["couple","illustration","watering can","roses","monstera plant","couch","sad expression","head plants","domestic scene","artwork"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "audio", date: "2026-06-12T13:00:36.453-05:00", file: "2026-06-12T13:00:36.453-05:00.mp3",
    title: "Merry Christmas Mr. Lawrence", poster: "2026-06-12T13:00:36.453-05:00-poster.png", tags: ["piano","musician","studio","microphone","sheet music","black and white","lighting","glasses","blonde hair","silhouette"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:56:01.329-05:00", file: "2026-06-12T12:56:01.329-05:00.webp",
    tags: ["love advice","relationship tips","how to stay in love","curiosity in relationships","healthy boundaries","communication in love","emotional connection","romantic relationship","interdependence","codependence"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "audio", date: "2026-06-12T12:54:34.201-05:00", file: "2026-06-12T12:54:34.201-05:00.mp3",
    title: "Let It Be (Guitar)", poster: "2026-06-12T12:54:34.201-05:00-poster.jpeg", tags: ["The Beatles","Let It Be album cover","four-panel collage","John Lennon","Paul McCartney","George Harrison","Ringo Starr","microphone","1960s music","album artwork"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:50:35.247-05:00", file: "2026-06-12T12:50:35.247-05:00.webp",
    tags: ["street scene","window","guitar","waiting","building","tree","text overlay","woman","man","urban"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "quote", date: "2026-06-12T12:49:38.279-05:00",
    quote: "Dead people receive more flowers than living ones, because regret is stronger than gratitude" },

  { type: "image", date: "2026-06-12T12:47:46.635-05:00", file: "2026-06-12T12:47:46.635-05:00.webp",
    tags: ["teddy bear","stuffed animals","warehouse","dark lighting","text overlay","white teddy bear","toys","fuzzy texture","arrangement","store"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:46:37.578-05:00", file: "2026-06-12T12:46:37.578-05:00.webp",
    desc: "1 year to a 10 year old is 10 percent of his life, but to a 100 year old it's 1 percent", tags: ["time perception","age progression","life stages","timeline","childhood","early adulthood","senior years","visual representation","conceptual diagram","bar chart"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "audio", date: "2026-06-12T12:44:24.297-05:00", file: "2026-06-12T12:44:24.297-05:00.mp3",
    title: "Elijah Who - Hello", poster: "2026-06-12T12:44:24.297-05:00-poster.png", tags: ["greeting","introduction","name exchange","polite conversation","small talk","social interaction","thank you","repetition","confusion","disbelief"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:43:20.600-05:00", file: "2026-06-12T12:43:20.600-05:00.webp",
    tags: ["Anime","Forest","Character","Dog","Weapon","Native American attire","Night scene","Foliage","Fur","Earring"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:43:10.942-05:00", file: "2026-06-12T12:43:10.942-05:00.webp",
    tags: ["Revenge bedtime procrastination","psychological phenomenon","sleep behavior","procrastination","control over time","nighttime habits","self-regulation","sleep deprivation","behavioral psychology","sleep schedule"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:43:02.204-05:00", file: "2026-06-12T12:43:02.204-05:00.webp",
    tags: ["woman combing hair","mirror","desk lamp","long hair","hand holding comb","bedroom setting","text overlay","self-care","reflection","beauty routine"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:42:51.357-05:00", file: "2026-06-12T12:42:51.357-05:00.webp",
    tags: ["monochrome","staircase","silhouette","architecture","light and shadow","abstract","minimalist","human figure","geometric","concrete"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:41:10.547-05:00", file: "2026-06-12T12:41:10.547-05:00.webp",
    tags: ["dog","dachshund","sunlight","floor","kitchen","refrigerator","wooden floor","mat","relaxing","sunbeam"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:40:57.455-05:00", file: "2026-06-12T12:40:57.455-05:00.webp",
    tags: ["text message conversation","gym invitation","baby born","10 years friendship","2 days","retarded insult","dayum","i cant bro","remember","man i think youre really retarded"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T12:39:21.368-05:00", file: "2026-06-12T12:39:21.368-05:00.webp",
    tags: ["man","computer equipment","monitor","electronics","audio mixer","circuitry","wires","blue screen","shack","technical setup"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-12T03:19:29.244-05:00", file: "2026-06-12T03:19:29.244-05:00.jpg",
    desc: "Downtown Dallas - circa 2017", tags: ["abandoned building","urban decay","water puddle","concrete sidewalk","large industrial building","broken windows","sunlit facade","dilapidated structure","exposed wiring","empty lot"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-12T02:59:24.886-05:00", file: "2026-06-12T02:59:24.886-05:00.png",
    tags: ["Museum of Contemporary Art","Architectural landmark","Sail-shaped structures","Public plaza","Urban landscape","People walking","Overcast sky","Modern architecture","Cultural institution","Stone pavement"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "audio", date: "2026-06-12T01:51:43.644-05:00", file: "2026-06-12T01:51:43.644-05:00.m4a",
    title: "Our God is an Awesome God", link: "https://www.youtube.com/watch?v=PP9BjKnDaFk", poster: "2026-06-12T01:51:43.644-05:00-poster.jpg", tags: ["lyrics","composition","Lee","Zongsheng","song","music","artist","repeated","repetition","repeatedly"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "audio", date: "2026-06-12T01:05:39.046-05:00", file: "2026-06-12T01:05:39.046-05:00.mp4",
    title: "Darling I Do (Wedding Vows)", desc: "vows are not a list of reasons why you love someone, they are a list of promises you make for someone", poster: "2026-06-12T01:05:39.046-05:00-poster.jpg", tags: ["wedding vows","marriage promise","faithful friend","lover pursuit","repetition of yes","for better or worse","for richer for poorer","in sickness and in hell","till death do you part","love each other"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-11T19:23:01.691-05:00", file: "2026-06-11T19:23:01.691-05:00.webp",
    link: "https://maps.app.goo.gl/BV7zCbLry34rvqmB7", tags: ["interior architecture","grand lobby","wooden ceiling","modern sculpture","indoor garden","seating area","patterned flooring","multi-level structure","luxury hotel","vertical garden"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-11T19:21:28.740-05:00", file: "2026-06-11T19:21:28.740-05:00.jpg",
    tags: ["book cover","Alain de Botton","Essays in Love","Picador","Macmillan London","title page","paper","aged paper","water stain","text"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-06-10T16:15:34.054-05:00", id: "uzDKm990MvQ",
    desc: "praise is the overflow of what you enjoy" },

  { type: "video", date: "2026-06-10T10:01:07.122-05:00", file: "2026-06-10T10:01:07.122-05:00.mov",
    desc: "Zhuhai Grand Theater", link: "https://share.google/wVzluW3nDm4GxOoLl", poster: "2026-06-10T10:01:07.122-05:00-poster.jpg", tags: ["Luzhou Grand Theater","modern architecture","spherical structures","public plaza","tourists","stone pavement","cloudy sky","landscaped trees","large building","outdoor gathering"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-10T01:01:17.463-05:00", file: "2026-06-10T01:01:17.463-05:00.png",
    link: "http://git.marcuschiu.com/var-log/enter-visual/art/draw-random-girl/", tags: ["short hair","blue tone","tear","side profile","dark hair","moody lighting","human face","soft focus","monochrome","subtle expression"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-09T23:51:28.050-05:00", file: "2026-06-09T23:51:28.050-05:00.webp",
    tags: ["anime","penguin character","female character","grocery store","text overlay","romantic misunderstanding","manga style","store aisle","cartoon","visual novel"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T20:38:35.308-05:00", file: "2026-06-09T20:38:35.308-05:00.webp",
    desc: "the most personal is the most creative", link: "https://archive.org/details/MereChristianityCSL/page/n125/mode/2up#:~:text=you%20will%20never,find%20eternal%20life.", tags: ["text excerpt","philosophical quote","literature","art","truth","originality","self-discovery","submission","eternal life","life principles"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T20:33:23.754-05:00", file: "2026-06-09T20:33:23.754-05:00.webp",
    tags: ["text","quote","life advice","boring lifestyle","peaceful living","routine","family time","work ethic","simple diet","walking"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T20:32:55.494-05:00", file: "2026-06-09T20:32:55.494-05:00.webp",
    tags: ["cartoon bears","eating together","text overlay","white bear","brown bear","food","animation","character design","simple background","meme"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T20:32:02.725-05:00", file: "2026-06-09T20:32:02.725-05:00.webp",
    tags: ["social media post","text-based meme","italics demonstration","TIL","text formatting","word emphasis","miscommunication","repetition","digital communication","internet humor"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T20:31:43.242-05:00", file: "2026-06-09T20:31:43.242-05:00.webp",
    link: "https://maps.app.goo.gl/BV7zCbLry34rvqmB7", tags: ["hotel lobby","modern interior","art installation","large sculpture","ceiling design","indoor seating","bar area","metal structure","lighting fixtures","high ceiling"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T13:11:17.983-05:00", file: "2026-06-09T13:11:17.983-05:00.jpeg",
    tags: ["night scene","beach","moon","stars","umbrella","deck chair","table","lamp","radio","book"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T13:08:58.278-05:00", file: "2026-06-09T13:08:58.278-05:00.png",
    tags: ["quote","poetry","Mary Oliver","Upstream","self-discovery","youth","stranger to self","existence","world exploration","literature"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T13:08:40.695-05:00", file: "2026-06-09T13:08:40.695-05:00.jpeg",
    tags: ["handwritten text","quote","growth","peace","dark background","blue text","inspirational","motivational","text on dark surface","cursive writing"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-09T13:03:52.793-05:00", file: "2026-06-09T13:03:52.793-05:00.webp",
    tags: ["red fox","sleeping","couch","text overlay","relaxation","animal","warm lighting","comfort","paw","text"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T23:25:28.249-05:00", file: "2026-06-08T23:25:28.249-05:00.jpg",
    tags: ["P Winnie the Pooh","cherry blossom tree","honey pot","text quote","watercolor style","sitting bear","nature scene","positive message","spring setting","illustration"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-08T23:25:21.316-05:00", file: "2026-06-08T23:25:21.316-05:00.webp",
    tags: ["bloodied cat","cartoon","text overlay","recovery","injured","red and blue","dripping blood","lying down","meme","sad"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-08T23:21:10.009-05:00", file: "2026-06-08T23:21:10.009-05:00.webp",
    tags: ["truth","lie","questioning","challenging","text-based","quote","philosophy","moral","comparison","text"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-08T23:13:59.023-05:00", file: "2026-06-08T23:13:59.023-05:00.jpg",
    tags: ["child","teddy bear","wooden fence","nature","illustration","text overlay","memory","fun","cartoon","outdoor"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T23:11:03.873-05:00", file: "2026-06-08T23:11:03.873-05:00.webp",
    tags: ["cat paw","oreo cookie","white fur","hand holding","striped cat","cat toy","cute animal","food mimicry","pet accessory","Oreo cat paw"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "youtube", date: "2026-06-08T23:01:12.757-05:00", id: "PP9BjKnDaFk",
    hidden: true },

  { type: "video", date: "2026-06-08T22:59:41.513-05:00", file: "2026-06-08T22:59:41.513-05:00.mov",
    desc: "jellyfish", poster: "2026-06-08T22:59:41.513-05:00-poster.jpg", tags: ["jellyfish","marine life","aquatic animal","blue background","translucent body","striped bell","long tentacles","bioluminescent","underwater","soft coral"], tagProvider: "ollama", tagModel: "qwen3-vl:8b", hidden: true },

  { type: "image", date: "2026-06-08T19:58:33.441-05:00", file: "2026-06-08T19:58:33.441-05:00.jpg",
    tags: ["Zoom meeting","Text message","Chat conversation","Thank you habit","You're welcome","Lol","Chuckling","Delivered timestamp","1:27 PM","K avatar"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T19:58:17.091-05:00", file: "2026-06-08T19:58:17.091-05:00.jpeg",
    link: "https://www.imdb.com/title/tt1913273", tags: ["handheld sketch","anime characters","pencil drawing","six-panel layout","Anohana reference","2013 date","character portraits","school uniforms","glasses character","tied hair"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T19:57:48.626-05:00", file: "2026-06-08T19:57:48.626-05:00.jpeg",
    desc: "mich star boba", link: "https://share.google/8Kedbj52NAAyVMJmW", tags: ["Taiwanese tea","bubble tea","San Chen","handheld drink","strawberry flavor","paper sleeve","twine","outdoor setting","people in background","plastic cup"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T19:57:20.077-05:00", file: "2026-06-08T19:57:20.077-05:00.jpeg",
    desc: "a butt", link: "https://maps.app.goo.gl/bX7CU7NCin6pseH36", tags: ["pink inflatable sculpture","stone building","yellow banner","exhibitions","urban art","large-scale art","public art","building facade","window","sky"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T12:03:00.000-05:00", file: "2026-06-08T12:03:00.000-05:00.webp",
    tags: ["poetry","emotional text","relationship","heartbreak","lyrics","text-based art","intimate feelings","unrequited love","despair","hopelessness"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T12:02:00.000-05:00", file: "2026-06-08T12:02:00.000-05:00.webp",
    desc: "Geodude Hanger", link: "https://www.etsy.com/market/geodude_hanger", tags: ["Pokémon","Muk","3D print","handheld","watch","purple helmet","gray background"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T12:01:00.000-05:00", file: "2026-06-08T12:01:00.000-05:00.webp",
    link: "https://maps.app.goo.gl/BV7zCbLry34rvqmB7", tags: ["interior architecture","vertical garden","lobby","elevators","art installation","multi-level building","indoor plants","modern design","staircase","lighting fixtures"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },

  { type: "image", date: "2026-06-08T12:00:00.000-05:00", file: "2026-06-08T12:00:00.000-05:00.webp",
    tags: ["poetry","love","relationship","intimacy","romance","text","social media","quote","emotional connection","quiet moments"], tagProvider: "ollama", tagModel: "qwen3-vl:8b" },
];
