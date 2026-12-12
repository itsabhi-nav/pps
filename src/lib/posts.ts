// "Our Views": the party's articles. Each post carries all three languages. Replace with a CMS later;
// the pages only depend on this shape. `body` paragraphs may start with "## " (sub-heading).
export type Cat = "governance" | "education" | "society" | "culture";
type L3<T> = { hi: T; en: T; mr: T };
export type Post = {
  slug: string; date: string; cat: Cat; min: number; image: string;
  // Photos shown inside the article, in the middle. Any number: 1 = wide, 2 = pair, 3 = trio, 4+ = grid with a viewer.
  // To add your own: put files in public/blog/<slug>/ and list them here, e.g. "/blog/my-post/1.jpg".
  photos?: string[]; photoCap?: L3<string>;
  title: L3<string>; excerpt: L3<string>; quote: L3<string>; body: L3<string[]>;
};

export const cats: Cat[] = ["governance", "education", "society", "culture"];

export const posts: Post[] = [
  {
    slug: "temples-for-devotees",
    date: "2026-11-24", cat: "governance", min: 4, image: "/photos/aarti.jpg",
    photos: ["/photos/redfort.jpg"],
    photoCap: { en: "Faith that serves: offerings returning to the community.", hi: "सेवा करती आस्था: चढ़ावा समाज के पास लौटे।", mr: "सेवा करणारी श्रद्धा: अर्पण समाजाकडे परत." },
    title: {
      en: "Temples belong to devotees, not to governments",
      hi: "मंदिर श्रद्धालुओं के हैं, सरकारों के नहीं",
      mr: "मंदिरे भाविकांची आहेत, सरकारांची नाहीत",
    },
    excerpt: {
      en: "Why the party wants an independent Sanatan Board to run Hindu temples, and where the offerings should go.",
      hi: "पार्टी हिंदू मंदिरों के संचालन के लिए स्वतंत्र सनातन बोर्ड क्यों चाहती है, और चढ़ावा कहाँ लगना चाहिए।",
      mr: "हिंदू मंदिरांच्या व्यवस्थापनासाठी पक्षाला स्वतंत्र सनातन बोर्ड का हवा आहे, आणि अर्पण कुठे वापरले जावे.",
    },
    quote: {
      en: "What devotees offer in faith should return to society as education, care and relief.",
      hi: "श्रद्धा से चढ़ाया गया दान शिक्षा, सेवा और राहत बनकर समाज में लौटना चाहिए।",
      mr: "श्रद्धेने वाहिलेले दान शिक्षण, सेवा आणि मदत बनून समाजात परतले पाहिजे.",
    },
    body: {
      en: [
        "Across India, a large number of Hindu temples are managed by state governments. Devotees give offerings in faith, yet they have little say in how that money is used or how the temple is run.",
        "The party proposes ending government control over Hindu temples and handing their management to an independent Sanatan Board, made up of people from the tradition itself and answerable to the devotees.",
        "## Where the offerings should go",
        "We propose that 50% of temple funds be used for the poor, for education and for the welfare of society. Temples have always been centres of service, of food, learning and shelter. This simply restores that purpose.",
        "Transparent accounts, published every year, would let any devotee see where their offering went. That is what trust looks like.",
      ],
      hi: [
        "देश भर में बड़ी संख्या में हिंदू मंदिरों का प्रबंधन राज्य सरकारों के पास है। श्रद्धालु आस्था से चढ़ावा देते हैं, लेकिन उस धन के उपयोग या मंदिर के संचालन में उनकी कोई भूमिका नहीं होती।",
        "पार्टी का प्रस्ताव है कि हिंदू मंदिरों पर से सरकारी नियंत्रण समाप्त हो और उनका प्रबंधन एक स्वतंत्र सनातन बोर्ड को सौंपा जाए, जिसमें परंपरा से जुड़े लोग हों और जो श्रद्धालुओं के प्रति उत्तरदायी हो।",
        "## चढ़ावा कहाँ लगे",
        "हमारा प्रस्ताव है कि मंदिर निधि का 50% गरीबों, शिक्षा और समाज के कल्याण में लगे। मंदिर सदा से सेवा, भोजन, विद्या और आश्रय के केंद्र रहे हैं। यह प्रस्ताव उसी उद्देश्य को वापस लाता है।",
        "हर वर्ष प्रकाशित पारदर्शी हिसाब से कोई भी श्रद्धालु देख सकेगा कि उसका चढ़ावा कहाँ गया। भरोसा ऐसे ही बनता है।",
      ],
      mr: [
        "देशभरात मोठ्या संख्येने हिंदू मंदिरांचे व्यवस्थापन राज्य सरकारांकडे आहे. भाविक श्रद्धेने अर्पण करतात, पण त्या पैशाचा वापर कसा होतो किंवा मंदिर कसे चालते यात त्यांचा सहभाग नसतो.",
        "पक्षाचा प्रस्ताव आहे की हिंदू मंदिरांवरील सरकारी नियंत्रण संपवावे आणि त्यांचे व्यवस्थापन स्वतंत्र सनातन बोर्डाकडे सोपवावे; त्यात परंपरेशी जोडलेले लोक असावेत आणि ते भाविकांना उत्तरदायी असावे.",
        "## अर्पण कुठे वापरले जावे",
        "आमचा प्रस्ताव आहे की मंदिर निधीपैकी ५०% गरिबांसाठी, शिक्षणासाठी आणि समाजकल्याणासाठी वापरला जावा. मंदिरे नेहमीच सेवा, अन्न, विद्या आणि आश्रयाची केंद्रे राहिली आहेत. हा प्रस्ताव त्याच उद्देशाला परत आणतो.",
        "दरवर्षी प्रसिद्ध होणाऱ्या पारदर्शक हिशेबामुळे प्रत्येक भाविकाला आपले अर्पण कुठे गेले हे पाहता येईल. विश्वास असाच घडतो.",
      ],
    },
  },
  {
    slug: "one-bharat-one-curriculum",
    date: "2026-11-10", cat: "education", min: 4, image: "/gallery/prog_A.jpg",
    photos: ["/gallery/prog_B-1.jpg", "/gallery/prog_f.jpg", "/gallery/prog_g.jpg"],
    title: {
      en: "One Bharat, one curriculum, in every Indian language",
      hi: "एक भारत, एक पाठ्यक्रम, हर भारतीय भाषा में",
      mr: "एक भारत, एक अभ्यासक्रम, प्रत्येक भारतीय भाषेत",
    },
    excerpt: {
      en: "Free education up to Class 10, an independent education board, and Indian history at the centre of the classroom.",
      hi: "कक्षा 10 तक निःशुल्क शिक्षा, स्वतंत्र शिक्षा बोर्ड और कक्षा के केंद्र में भारतीय इतिहास।",
      mr: "इयत्ता १० पर्यंत मोफत शिक्षण, स्वतंत्र शिक्षण मंडळ आणि वर्गाच्या केंद्रस्थानी भारतीय इतिहास.",
    },
    quote: {
      en: "A child should be able to learn the whole of Bharat in the language she speaks at home.",
      hi: "हर बच्चा अपने घर की भाषा में पूरा भारत सीख सके।",
      mr: "प्रत्येक मूल आपल्या घरच्या भाषेत संपूर्ण भारत शिकू शकले पाहिजे.",
    },
    body: {
      en: [
        "Children across the country study very different syllabi, in very different conditions. A child's future should not depend on which board her school happens to follow.",
        "The party proposes one curriculum for all of Bharat, with free education up to Class 10, available in all Indian languages, so that no child is held back because the lessons are in a language she does not speak at home.",
        "## An independent board, and our own history",
        "Schools should come under an independent education board, free from short-term political change. Indian history, culture and values should have a central place in what is taught, not a footnote.",
        "Education is the slowest and surest way to build a nation. We would rather do it carefully and do it for everyone.",
      ],
      hi: [
        "देश भर के बच्चे बहुत अलग पाठ्यक्रम पढ़ते हैं, और बहुत अलग परिस्थितियों में। किसी बच्चे का भविष्य इस पर निर्भर नहीं होना चाहिए कि उसका स्कूल कौन-सा बोर्ड मानता है।",
        "पार्टी का प्रस्ताव है कि पूरे भारत के लिए एक पाठ्यक्रम हो, कक्षा 10 तक निःशुल्क शिक्षा हो और वह सभी भारतीय भाषाओं में उपलब्ध हो, ताकि कोई बच्चा इसलिए पीछे न रहे कि पाठ उस भाषा में है जो घर में नहीं बोली जाती।",
        "## स्वतंत्र बोर्ड और अपना इतिहास",
        "विद्यालय एक स्वतंत्र शिक्षा बोर्ड के अधीन हों, जो अल्पकालिक राजनीतिक बदलावों से मुक्त रहे। भारतीय इतिहास, संस्कृति और मूल्यों को पढ़ाई के केंद्र में स्थान मिले, हाशिये पर नहीं।",
        "शिक्षा राष्ट्र बनाने का सबसे धीमा, पर सबसे पक्का रास्ता है। हम इसे सावधानी से, और सबके लिए करना चाहते हैं।",
      ],
      mr: [
        "देशभरातील मुले वेगवेगळे अभ्यासक्रम, वेगवेगळ्या परिस्थितीत शिकतात. एखाद्या मुलाचे भविष्य त्याची शाळा कोणते मंडळ मानते यावर अवलंबून असू नये.",
        "पक्षाचा प्रस्ताव आहे की संपूर्ण भारतासाठी एकच अभ्यासक्रम असावा, इयत्ता १० पर्यंत शिक्षण मोफत असावे आणि ते सर्व भारतीय भाषांत उपलब्ध असावे, जेणेकरून घरी न बोलली जाणारी भाषा हे कारण ठरून कोणतेही मूल मागे राहू नये.",
        "## स्वतंत्र मंडळ आणि आपला इतिहास",
        "शाळा स्वतंत्र शिक्षण मंडळाच्या अखत्यारीत असाव्यात, जे अल्पकालीन राजकीय बदलांपासून मुक्त असेल. भारतीय इतिहास, संस्कृती आणि मूल्यांना शिक्षणात मध्यवर्ती स्थान मिळावे, तळटीप म्हणून नव्हे.",
        "शिक्षण हा राष्ट्र घडवण्याचा सर्वात संथ पण सर्वात भक्कम मार्ग आहे. आम्हाला तो काळजीपूर्वक आणि सर्वांसाठी करायचा आहे.",
      ],
    },
  },
  {
    slug: "gurukul-tradition",
    date: "2026-10-27", cat: "culture", min: 3, image: "/gallery/prog_C.jpg",
    photos: ["/gallery/prog_e.jpg", "/gallery/prog_x.jpg"],
    title: {
      en: "Bringing the gurukul back into the modern classroom",
      hi: "गुरुकुल परंपरा को आधुनिक कक्षा में वापस लाना",
      mr: "गुरुकुल परंपरा आधुनिक वर्गात परत आणणे",
    },
    excerpt: {
      en: "Government-supported gurukul institutions that teach discipline, Sanskrit and service alongside modern subjects.",
      hi: "सरकार-समर्थित गुरुकुल संस्थान, जो आधुनिक विषयों के साथ अनुशासन, संस्कृत और सेवा सिखाएँ।",
      mr: "आधुनिक विषयांसोबत शिस्त, संस्कृत आणि सेवा शिकवणाऱ्या सरकारी पाठबळ असलेल्या गुरुकुल संस्था.",
    },
    quote: {
      en: "The gurukul taught the whole person: mind, character and duty.",
      hi: "गुरुकुल पूरे व्यक्तित्व को गढ़ता था: मन, चरित्र और कर्तव्य।",
      mr: "गुरुकुल संपूर्ण व्यक्तिमत्त्व घडवत असे: मन, चारित्र्य आणि कर्तव्य.",
    },
    body: {
      en: [
        "For centuries the gurukul shaped learners who were not only skilled but disciplined, grounded and aware of their duty to society.",
        "The party proposes government support for gurukul institutions, so that this tradition is not left to survive on charity alone. They would teach modern subjects such as science and mathematics, together with Sanskrit, yoga and values.",
        "## Old roots, current needs",
        "This is not about looking backwards. It is about giving families a real choice: an education that prepares a child for a career and also for a life of character.",
      ],
      hi: [
        "सदियों तक गुरुकुल ने ऐसे विद्यार्थी गढ़े जो केवल कुशल ही नहीं, अनुशासित, जमीन से जुड़े और समाज के प्रति अपने कर्तव्य के प्रति सजग थे।",
        "पार्टी का प्रस्ताव है कि गुरुकुल संस्थानों को सरकारी सहयोग मिले, ताकि यह परंपरा केवल दान के भरोसे न रहे। वहाँ विज्ञान और गणित जैसे आधुनिक विषयों के साथ संस्कृत, योग और संस्कार भी पढ़ाए जाएँ।",
        "## पुरानी जड़ें, आज की ज़रूरतें",
        "यह पीछे देखने की बात नहीं है। यह परिवारों को एक वास्तविक विकल्प देने की बात है: ऐसी शिक्षा जो बच्चे को करियर और चरित्र, दोनों के लिए तैयार करे।",
      ],
      mr: [
        "शतकानुशतके गुरुकुलाने असे विद्यार्थी घडवले जे केवळ कुशल नव्हते, तर शिस्तबद्ध, मातीशी जोडलेले आणि समाजाप्रती आपल्या कर्तव्याची जाणीव असलेले होते.",
        "पक्षाचा प्रस्ताव आहे की गुरुकुल संस्थांना सरकारी पाठबळ मिळावे, जेणेकरून ही परंपरा केवळ देणग्यांवर टिकून राहू नये. तिथे विज्ञान आणि गणितासारख्या आधुनिक विषयांसोबत संस्कृत, योग आणि संस्कारही शिकवले जावेत.",
        "## जुनी मुळे, आजच्या गरजा",
        "ही मागे पाहण्याची गोष्ट नाही. ही कुटुंबांना खरा पर्याय देण्याची गोष्ट आहे: मुलाला करिअर आणि चारित्र्य, दोन्हीसाठी तयार करणारे शिक्षण.",
      ],
    },
  },
  {
    slug: "justice-for-all",
    date: "2026-10-12", cat: "society", min: 3, image: "/gallery/prog_x.jpg",
    photos: ["/gallery/jai-jawan-kisan.png"],
    title: {
      en: "Justice for all, appeasement of none",
      hi: "न्याय सबके लिए, तुष्टिकरण किसी का नहीं",
      mr: "न्याय सर्वांसाठी, तुष्टीकरण कोणाचेही नाही",
    },
    excerpt: {
      en: "Why laws should be gender-neutral and why equal treatment is the heart of a fair republic.",
      hi: "कानून लिंग-निरपेक्ष क्यों होने चाहिए, और समान व्यवहार निष्पक्ष गणराज्य का मूल क्यों है।",
      mr: "कायदे लिंग-निरपेक्ष का असावेत आणि समान वागणूक न्याय्य प्रजासत्ताकाचा गाभा का आहे.",
    },
    quote: {
      en: "A law that protects only one side is not justice. It is a half-promise.",
      hi: "जो कानून केवल एक पक्ष की रक्षा करे, वह न्याय नहीं, आधा वादा है।",
      mr: "जो कायदा फक्त एकाच बाजूचे रक्षण करतो तो न्याय नाही, अर्धे आश्वासन आहे.",
    },
    body: {
      en: [
        "The test of a good law is simple: would it treat every citizen the same way, whoever they are? Where the answer is no, the law needs another look.",
        "The party's position is that all laws should be gender-neutral. A man and a woman who are wronged should both be able to seek justice, and both should be equally accountable when they do wrong.",
        "## Equal before the law",
        "Our slogan is short: justice for all, appeasement of none. No community and no group should be favoured or neglected for political advantage. Equal treatment builds trust, and trust holds a country together.",
      ],
      hi: [
        "अच्छे कानून की कसौटी सरल है: क्या वह हर नागरिक के साथ, वह कोई भी हो, एक-सा व्यवहार करता है? जहाँ उत्तर 'नहीं' है, वहाँ कानून को दोबारा देखना होगा।",
        "पार्टी की स्थिति है कि सभी कानून लिंग-निरपेक्ष हों। अन्याय का शिकार हुए पुरुष और स्त्री, दोनों को न्याय माँगने का अधिकार हो, और गलती करने पर दोनों समान रूप से जवाबदेह हों।",
        "## कानून के सामने सब समान",
        "हमारा नारा छोटा है: न्याय सबके लिए, तुष्टिकरण किसी का नहीं। किसी समुदाय या समूह को राजनीतिक लाभ के लिए न तो विशेष तरजीह मिले और न उपेक्षा। समान व्यवहार से भरोसा बनता है, और भरोसा ही देश को जोड़े रखता है।",
      ],
      mr: [
        "चांगल्या कायद्याची कसोटी सोपी आहे: तो प्रत्येक नागरिकाशी, तो कोणीही असो, सारखेच वागतो का? जिथे उत्तर 'नाही' आहे, तिथे कायद्याचा पुन्हा विचार करावा लागेल.",
        "पक्षाची भूमिका आहे की सर्व कायदे लिंग-निरपेक्ष असावेत. अन्याय झालेल्या पुरुषाला आणि स्त्रीला दोघांनाही न्याय मागता यावा, आणि चूक केल्यास दोघेही सारखेच जबाबदार असावेत.",
        "## कायद्यासमोर सर्व समान",
        "आमची घोषणा छोटी आहे: न्याय सर्वांसाठी, तुष्टीकरण कोणाचेही नाही. राजकीय फायद्यासाठी कोणत्याही समुदायाला किंवा गटाला विशेष झुकते माप किंवा दुर्लक्ष मिळू नये. समान वागणुकीतून विश्वास निर्माण होतो आणि विश्वासच देशाला जोडून ठेवतो.",
      ],
    },
  },
  {
    slug: "police-reform-now",
    date: "2026-09-29", cat: "governance", min: 3, image: "/gallery/prog_D.jpg",
    photos: ["/gallery/prog_A.jpg", "/gallery/prog_C.jpg", "/gallery/prog_f.jpg", "/gallery/prog_g.jpg"],
    photoCap: { en: "On the ground with the people we speak for.", hi: "उन लोगों के बीच, जिनकी हम बात करते हैं।", mr: "ज्यांच्याबद्दल आम्ही बोलतो त्यांच्यासोबत." },
    title: {
      en: "Police reform that has waited long enough",
      hi: "पुलिस सुधार, जिसका इंतज़ार बहुत हो चुका",
      mr: "पोलीस सुधारणा, ज्यासाठी खूप प्रतीक्षा झाली",
    },
    excerpt: {
      en: "Implement the pending reform report, give the force fair pay and hours, and put it under an independent authority.",
      hi: "लंबित सुधार रिपोर्ट लागू हो, बल को उचित वेतन और ड्यूटी-घंटे मिलें, और उसका संचालन स्वतंत्र प्राधिकरण करे।",
      mr: "प्रलंबित सुधारणा अहवाल लागू व्हावा, दलाला योग्य वेतन व कामाचे तास मिळावेत आणि ते स्वतंत्र प्राधिकरणाच्या अखत्यारीत असावे.",
    },
    quote: {
      en: "A police officer who is overworked and underpaid cannot be asked to be perfect.",
      hi: "जिस पुलिसकर्मी से बहुत काम लिया जाए और कम वेतन मिले, उससे पूर्णता की आशा नहीं की जा सकती।",
      mr: "ज्या पोलिसावर कामाचा अतिरिक्त भार आणि कमी वेतन आहे, त्याच्याकडून परिपूर्णतेची अपेक्षा करता येत नाही.",
    },
    body: {
      en: [
        "A reform report on policing has been pending for years. The people who pay the price are citizens waiting for fair investigation and officers working under pressure.",
        "The party proposes implementing that report in full, improving working conditions, pay and hours for the force, and placing the police under an independent regulatory authority so that day-to-day policing is not steered by political convenience.",
        "## Trust runs both ways",
        "When the police are respected and well supported, they can be firm and fair. When they are neither, citizens lose confidence. Reform serves both.",
      ],
      hi: [
        "पुलिस व्यवस्था पर एक सुधार रिपोर्ट वर्षों से लंबित है। इसकी कीमत वे नागरिक चुकाते हैं जो निष्पक्ष जाँच की प्रतीक्षा में हैं, और वे अधिकारी जो दबाव में काम करते हैं।",
        "पार्टी का प्रस्ताव है कि उस रिपोर्ट को पूरी तरह लागू किया जाए, बल के लिए काम की स्थितियाँ, वेतन और ड्यूटी-घंटे बेहतर हों, और पुलिस एक स्वतंत्र नियामक प्राधिकरण के अधीन हो, ताकि रोज़मर्रा की पुलिसिंग राजनीतिक सुविधा से न चले।",
        "## भरोसा दोनों तरफ़ चलता है",
        "जब पुलिस का सम्मान हो और उसे पूरा सहयोग मिले, तब वह सख़्त भी रह सकती है और निष्पक्ष भी। जब ऐसा नहीं होता, नागरिकों का विश्वास टूटता है। सुधार दोनों के हित में है।",
      ],
      mr: [
        "पोलीस व्यवस्थेवरील सुधारणा अहवाल वर्षानुवर्षे प्रलंबित आहे. त्याची किंमत निष्पक्ष तपासाची वाट पाहणारे नागरिक आणि दबावाखाली काम करणारे अधिकारी मोजतात.",
        "पक्षाचा प्रस्ताव आहे की तो अहवाल पूर्णपणे लागू व्हावा, दलातील कामाची परिस्थिती, वेतन आणि कामाचे तास सुधारावेत आणि पोलीस स्वतंत्र नियामक प्राधिकरणाच्या अखत्यारीत असावेत, जेणेकरून दैनंदिन पोलिसिंग राजकीय सोयीनुसार चालणार नाही.",
        "## विश्वास दोन्ही बाजूंनी चालतो",
        "पोलिसांचा आदर आणि पूर्ण पाठबळ असेल तर ते कठोरही राहू शकतात आणि न्याय्यही. तसे नसेल तर नागरिकांचा विश्वास कमी होतो. सुधारणा दोघांच्याही हिताची आहे.",
      ],
    },
  },
  {
    slug: "a-roof-for-every-family",
    date: "2026-09-15", cat: "society", min: 3, image: "/gallery/prog_e.jpg",
    photos: ["/gallery/prog_B-1.jpg", "/gallery/prog_D.jpg"],
    title: {
      en: "A roof for every family: housing on a war footing",
      hi: "हर परिवार के सिर पर छत: युद्धस्तर पर आवास",
      mr: "प्रत्येक कुटुंबाच्या डोक्यावर छप्पर: युद्धपातळीवर घरे",
    },
    excerpt: {
      en: "Affordable housing schemes pursued with the urgency the need deserves, with better public transport to connect them.",
      hi: "किफ़ायती आवास योजनाएँ उस तत्परता से, जिसकी ज़रूरत है, और उन्हें जोड़ने के लिए बेहतर सार्वजनिक परिवहन।",
      mr: "गरजेनुसार तत्परतेने राबवलेल्या परवडणाऱ्या घरांच्या योजना आणि त्यांना जोडणारी उत्तम सार्वजनिक वाहतूक.",
    },
    quote: {
      en: "A home is where a family's dignity, savings and future begin.",
      hi: "घर वह जगह है जहाँ से परिवार की गरिमा, बचत और भविष्य शुरू होता है।",
      mr: "घर म्हणजे कुटुंबाच्या सन्मानाची, बचतीची आणि भविष्याची सुरुवात.",
    },
    body: {
      en: [
        "For millions of families a home of their own remains out of reach, because prices climb faster than incomes. Schemes exist, but they move slowly.",
        "The party proposes implementing affordable housing schemes on a war footing: clear targets, fixed timelines and public accountability for delivery.",
        "## Homes need connections",
        "Housing works only when people can reach work and school. We also propose modernising mass transit, such as suburban rail, with greater safety, comfort and reliability, using public–private participation where it helps the commuter.",
      ],
      hi: [
        "लाखों परिवारों के लिए अपना घर अब भी पहुँच से बाहर है, क्योंकि दाम आय से तेज़ी से बढ़ते हैं। योजनाएँ हैं, पर उनकी गति धीमी है।",
        "पार्टी का प्रस्ताव है कि किफ़ायती आवास योजनाएँ युद्धस्तर पर लागू हों: स्पष्ट लक्ष्य, तय समय-सीमा और परिणाम के प्रति सार्वजनिक जवाबदेही।",
        "## घरों को जोड़ना भी ज़रूरी",
        "आवास तभी काम का है जब लोग काम और स्कूल तक पहुँच सकें। हम उपनगरीय रेल जैसे जन-परिवहन को भी अधिक सुरक्षा, आराम और भरोसे के साथ आधुनिक बनाने का प्रस्ताव रखते हैं, और जहाँ यात्री को लाभ हो वहाँ सार्वजनिक-निजी भागीदारी का उपयोग।",
      ],
      mr: [
        "लाखो कुटुंबांसाठी स्वतःचे घर अजूनही आवाक्याबाहेर आहे, कारण किमती उत्पन्नापेक्षा वेगाने वाढतात. योजना आहेत, पण त्यांची गती संथ आहे.",
        "पक्षाचा प्रस्ताव आहे की परवडणाऱ्या घरांच्या योजना युद्धपातळीवर राबवल्या जाव्यात: स्पष्ट लक्ष्य, ठरलेली कालमर्यादा आणि अंमलबजावणीबद्दल सार्वजनिक उत्तरदायित्व.",
        "## घरांना जोडणेही गरजेचे",
        "लोक कामावर आणि शाळेत पोहोचू शकतील तरच घरांचा उपयोग. आम्ही उपनगरीय रेल्वेसारखी सार्वजनिक वाहतूक अधिक सुरक्षितता, आराम आणि विश्वासार्हतेसह आधुनिक करण्याचा प्रस्ताव देतो, आणि प्रवाशाला फायदा होईल तिथे सार्वजनिक-खासगी भागीदारीचा वापर.",
      ],
    },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const byDate = [...posts].sort((a, b) => b.date.localeCompare(a.date));
