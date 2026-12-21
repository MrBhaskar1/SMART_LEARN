// SMART LEARN - Brain Puzzle Question Bank

const brainQuestions = [
    {
        id: 1,
        age: "3-5",
        level: "easy",
        question: "Which animal says Meow? / म्याऊँ कौन करता है?",
        options: ["Dog / कुत्ता", "Cat / बिल्ली", "Cow / गाय", "Lion / शेर"],
        answer: "Cat / बिल्ली"
    },
    {
        id: 2,
        age: "3-5",
        level: "easy",
        question: "How many eyes do you have? / आपकी कितनी आँखें हैं?",
        options: ["One / एक", "Two / दो", "Three / तीन", "Four / चार"],
        answer: "Two / दो"
    },
    {
        id: 3,
        age: "3-5",
        level: "easy",
        question: "Which shape is round? / कौन-सी आकृति गोल है?",
        options: ["Square / वर्ग", "Triangle / त्रिभुज", "Circle / वृत्त", "Rectangle / आयत"],
        answer: "Circle / वृत्त"
    },
    {
        id: 4,
        age: "3-5",
        level: "easy",
        question: "Which fruit is yellow? / कौन-सा फल पीला होता है?",
        options: ["Apple / सेब", "Banana / केला", "Grapes / अंगूर", "Orange / संतरा"],
        answer: "Banana / केला"
    },
    {
        id: 5,
        age: "6-7",
        level: "medium",
        question: "What is 5 + 3? / 5 + 3 कितना होता है?",
        options: ["6", "7", "8", "9"],
        answer: "8"
    },
    {
        id: 6,
        age: "8-9",
        level: "hard",
        question: "Which planet is closest to the Sun? / सूर्य के सबसे नजदीक कौन-सा ग्रह है?",
        options: ["Earth / पृथ्वी", "Mars / मंगल", "Mercury / बुध", "Venus / शुक्र"],
        answer: "Mercury / बुध"
    },

    {
        id: 7,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "Which animal gives us milk? / हमें दूध कौन-सा जानवर देता है?",
        options: ["Dog / कुत्ता", "Cow / गाय", "Cat / बिल्ली", "Lion / शेर"],
        answer: "Cow / गाय"
    },
    {
        id: 8,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "Which fruit is red? / कौन-सा फल लाल होता है?",
        options: ["Apple / सेब", "Banana / केला", "Mango / आम", "Grapes / अंगूर"],
        answer: "Apple / सेब"
    },
    {
        id: 9,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "What is the colour of the sky? / आसमान का रंग कैसा होता है?",
        options: ["Green / हरा", "Blue / नीला", "Black / काला", "Pink / गुलाबी"],
        answer: "Blue / नीला"
    },
    {
        id: 10,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "How many legs does a dog have? / कुत्ते के कितने पैर होते हैं?",
        options: ["Two / दो", "Three / तीन", "Four / चार", "Five / पाँच"],
        answer: "Four / चार"
    },
    {
        id: 11,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "Which shape has three sides? / किस आकृति की तीन भुजाएँ होती हैं?",
        options: ["Circle / वृत्त", "Square / वर्ग", "Triangle / त्रिभुज", "Rectangle / आयत"],
        answer: "Triangle / त्रिभुज"
    },
    {
        id: 12,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "Which bird can talk like humans? / कौन-सा पक्षी इंसानों की तरह बोल सकता है?",
        options: ["Parrot / तोता", "Crow / कौआ", "Duck / बत्तख", "Sparrow / गौरैया"],
        answer: "Parrot / तोता"
    },
    {
        id: 13,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "What comes after number 4? / संख्या 4 के बाद क्या आता है?",
        options: ["3", "5", "6", "7"],
        answer: "5"
    },
    {
        id: 14,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "Which fruit is yellow? / कौन-सा फल पीला होता है?",
        options: ["Apple / सेब", "Banana / केला", "Grapes / अंगूर", "Cherry / चेरी"],
        answer: "Banana / केला"
    },
    {
        id: 15,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "Which animal says Moo? / मुँ कौन करता है?",
        options: ["Cow / गाय", "Cat / बिल्ली", "Dog / कुत्ता", "Horse / घोड़ा"],
        answer: "Cow / गाय"
    },
    {
        id: 16,
        set: 1,
        age: "3-5",
        level: "easy",
        question: "How many wheels does a bicycle have? / साइकिल में कितने पहिए होते हैं?",
        options: ["One / एक", "Two / दो", "Three / तीन", "Four / चार"],
        answer: "Two / दो"
    },

    {
        id: 17,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "Which part of the body helps us to see? / शरीर का कौन-सा अंग हमें देखने में मदद करता है?",
        options: ["Ears / कान", "Eyes / आँखें", "Nose / नाक", "Hands / हाथ"],
        answer: "Eyes / आँखें"
    },
    {
        id: 18,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "Which bird can fly? / कौन-सा पक्षी उड़ सकता है?",
        options: ["Fish / मछली", "Parrot / तोता", "Cow / गाय", "Dog / कुत्ता"],
        answer: "Parrot / तोता"
    },
    {
        id: 19,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "How many fingers are on one hand? / एक हाथ में कितनी उँगलियाँ होती हैं?",
        options: ["Three / तीन", "Four / चार", "Five / पाँच", "Six / छह"],
        answer: "Five / पाँच"
    },
    {
        id: 20,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "Which animal gives us wool? / हमें ऊन किस जानवर से मिलता है?",
        options: ["Sheep / भेड़", "Dog / कुत्ता", "Cat / बिल्ली", "Horse / घोड़ा"],
        answer: "Sheep / भेड़"
    },
    {
        id: 21,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "What do we use to brush our teeth? / दाँत साफ करने के लिए हम क्या इस्तेमाल करते हैं?",
        options: ["Spoon / चम्मच", "Toothbrush / टूथब्रश", "Comb / कंघी", "Cup / कप"],
        answer: "Toothbrush / टूथब्रश"
    },
    {
        id: 22,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "Which colour is a ripe banana? / पका हुआ केला किस रंग का होता है?",
        options: ["Blue / नीला", "Yellow / पीला", "Black / काला", "Purple / बैंगनी"],
        answer: "Yellow / पीला"
    },
    {
        id: 23,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "Which animal lives in water? / कौन-सा जानवर पानी में रहता है?",
        options: ["Fish / मछली", "Lion / शेर", "Monkey / बंदर", "Elephant / हाथी"],
        answer: "Fish / मछली"
    },
    {
        id: 24,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "What do we wear on our feet? / हम अपने पैरों में क्या पहनते हैं?",
        options: ["Gloves / दस्ताने", "Shoes / जूते", "Cap / टोपी", "Shirt / कमीज"],
        answer: "Shoes / जूते"
    },
    {
        id: 25,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "Which shape has four equal sides? / किस आकृति की चारों भुजाएँ बराबर होती हैं?",
        options: ["Circle / वृत्त", "Triangle / त्रिभुज", "Square / वर्ग", "Oval / अंडाकार"],
        answer: "Square / वर्ग"
    },
    {
        id: 26,
        set: 2,
        age: "3-5",
        level: "easy",
        question: "What do plants need to grow? / पौधों को बढ़ने के लिए क्या चाहिए?",
        options: ["Water / पानी", "Plastic / प्लास्टिक", "Stone / पत्थर", "Shoes / जूते"],
        answer: "Water / पानी"
    },
    // SET 3 - EASY (Age 3-5)

{
    id: 27,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "Which animal says Meow? / कौन-सा जानवर म्याऊँ करता है?",
    options: ["Dog / कुत्ता", "Cat / बिल्ली", "Cow / गाय", "Lion / शेर"],
    answer: "Cat / बिल्ली"
},
{
    id: 28,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "How many eyes do we have? / हमारी कितनी आँखें होती हैं?",
    options: ["One / एक", "Two / दो", "Three / तीन", "Four / चार"],
    answer: "Two / दो"
},
{
    id: 29,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "Which fruit is red? / कौन-सा फल लाल होता है?",
    options: ["Apple / सेब", "Banana / केला", "Grapes / अंगूर", "Mango / आम"],
    answer: "Apple / सेब"
},
{
    id: 30,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "What comes after 5? / 5 के बाद क्या आता है?",
    options: ["3", "4", "6", "8"],
    answer: "6"
},
{
    id: 31,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "Which animal gives us eggs? / हमें अंडे कौन देता है?",
    options: ["Dog / कुत्ता", "Hen / मुर्गी", "Cow / गाय", "Goat / बकरी"],
    answer: "Hen / मुर्गी"
},
{
    id: 32,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "What color is the sun usually shown as? / सूरज को आमतौर पर किस रंग का दिखाते हैं?",
    options: ["Blue / नीला", "Green / हरा", "Yellow / पीला", "Black / काला"],
    answer: "Yellow / पीला"
},
{
    id: 33,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "Which shape has three sides? / किस आकृति की तीन भुजाएँ होती हैं?",
    options: ["Circle / गोला", "Square / वर्ग", "Triangle / त्रिभुज", "Rectangle / आयत"],
    answer: "Triangle / त्रिभुज"
},
{
    id: 34,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "Where do fish live? / मछलियाँ कहाँ रहती हैं?",
    options: ["Water / पानी", "Tree / पेड़", "Sky / आसमान", "House / घर"],
    answer: "Water / पानी"
},
{
    id: 35,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "Which body part helps us hear? / हम किस अंग से सुनते हैं?",
    options: ["Eyes / आँखें", "Ears / कान", "Nose / नाक", "Hands / हाथ"],
    answer: "Ears / कान"
},
{
    id: 36,
    set: 3,
    age: "3-5",
    level: "easy",
    question: "How many wheels does a tricycle have? / तिपहिया साइकिल में कितने पहिए होते हैं?",
    options: ["One / एक", "Two / दो", "Three / तीन", "Four / चार"],
    answer: "Three / तीन"
},

{
    id: 37,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "Which animal has a hump? / किस जानवर की पीठ पर कूबड़ होता है?",
    options: ["Camel / ऊँट", "Horse / घोड़ा", "Dog / कुत्ता", "Goat / बकरी"],
    answer: "Camel / ऊँट"
},
{
    id: 38,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "What do we use to cut paper? / कागज़ काटने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Scissors / कैंची", "Spoon / चम्मच", "Brush / ब्रश", "Comb / कंघी"],
    answer: "Scissors / कैंची"
},
{
    id: 39,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "Which animal has black and white stripes? / किस जानवर के शरीर पर काली-सफेद धारियाँ होती हैं?",
    options: ["Zebra / ज़ेब्रा", "Elephant / हाथी", "Monkey / बंदर", "Bear / भालू"],
    answer: "Zebra / ज़ेब्रा"
},
{
    id: 40,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "What do we wear when it rains? / बारिश में हम क्या पहनते हैं?",
    options: ["Raincoat / बरसाती", "Sweater / स्वेटर", "Cap / टोपी", "Socks / मोज़े"],
    answer: "Raincoat / बरसाती"
},
{
    id: 41,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "Which animal hops and has long ears? / कौन-सा जानवर उछलता है और उसके लंबे कान होते हैं?",
    options: ["Rabbit / खरगोश", "Cow / गाय", "Tiger / बाघ", "Fish / मछली"],
    answer: "Rabbit / खरगोश"
},
{
    id: 42,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "What do we use to clean our hair? / बाल साफ करने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Shampoo / शैम्पू", "Chalk / चॉक", "Glue / गोंद", "Paint / रंग"],
    answer: "Shampoo / शैम्पू"
},
{
    id: 43,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "Which part of a plant is usually under the ground? / पौधे का कौन-सा हिस्सा आमतौर पर जमीन के नीचे होता है?",
    options: ["Flower / फूल", "Root / जड़", "Leaf / पत्ता", "Fruit / फल"],
    answer: "Root / जड़"
},
{
    id: 44,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "What do we use to tell the time? / समय देखने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Clock / घड़ी", "Mirror / आईना", "Bottle / बोतल", "Bag / बैग"],
    answer: "Clock / घड़ी"
},
{
    id: 45,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "Which animal carries its baby in a pouch? / कौन-सा जानवर अपने बच्चे को थैली में रखता है?",
    options: ["Kangaroo / कंगारू", "Lion / शेर", "Fox / लोमड़ी", "Deer / हिरण"],
    answer: "Kangaroo / कंगारू"
},
{
    id: 46,
    set: 4,
    age: "3-5",
    level: "easy",
    question: "What do we call a baby dog? / कुत्ते के बच्चे को क्या कहते हैं?",
    options: ["Kitten / बिल्ली का बच्चा", "Puppy / पिल्ला", "Calf / बछड़ा", "Cub / शावक"],
    answer: "Puppy / पिल्ला"
},

// SET 5 - EASY (Age 3-5)

{
    id: 47,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "Which animal has a shell on its back? / किस जानवर की पीठ पर कठोर खोल होता है?",
    options: ["Turtle / कछुआ", "Horse / घोड़ा", "Goat / बकरी", "Deer / हिरण"],
    answer: "Turtle / कछुआ"
},
{
    id: 48,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "What do we use to dry our body after a bath? / नहाने के बाद शरीर सुखाने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Towel / तौलिया", "Pillow / तकिया", "Plate / प्लेट", "Shoes / जूते"],
    answer: "Towel / तौलिया"
},
{
    id: 49,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "Which animal has a mane? / किस जानवर के गले के चारों ओर घने बाल होते हैं?",
    options: ["Lion / शेर", "Rabbit / खरगोश", "Fish / मछली", "Duck / बतख"],
    answer: "Lion / शेर"
},
{
    id: 50,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "What do we use to open a locked door? / बंद ताला खोलने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Key / चाबी", "Pencil / पेंसिल", "Spoon / चम्मच", "Ball / गेंद"],
    answer: "Key / चाबी"
},
{
    id: 51,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "Which insect has colorful wings and flies? / किस कीड़े के रंगीन पंख होते हैं और वह उड़ता है?",
    options: ["Butterfly / तितली", "Ant / चींटी", "Worm / केंचुआ", "Snail / घोंघा"],
    answer: "Butterfly / तितली"
},
{
    id: 52,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "What do we wear on our head to protect it from the sun? / धूप से सिर बचाने के लिए क्या पहनते हैं?",
    options: ["Hat / टोपी", "Gloves / दस्ताने", "Belt / बेल्ट", "Shoes / जूते"],
    answer: "Hat / टोपी"
},
{
    id: 53,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "Which animal has eight legs? / किस जानवर के आठ पैर होते हैं?",
    options: ["Spider / मकड़ी", "Ant / चींटी", "Dog / कुत्ता", "Cat / बिल्ली"],
    answer: "Spider / मकड़ी"
},
{
    id: 54,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "What do we use to brush our hair? / बाल सँवारने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Comb / कंघी", "Fork / काँटा", "Cup / कप", "Eraser / रबर"],
    answer: "Comb / कंघी"
},
{
    id: 55,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "Which animal is famous for changing its color? / कौन-सा जानवर अपना रंग बदलने के लिए प्रसिद्ध है?",
    options: ["Chameleon / गिरगिट", "Elephant / हाथी", "Cow / गाय", "Horse / घोड़ा"],
    answer: "Chameleon / गिरगिट"
},
{
    id: 56,
    set: 5,
    age: "3-5",
    level: "easy",
    question: "What do we use to see our reflection? / अपना चेहरा देखने के लिए क्या इस्तेमाल करते हैं?",
    options: ["Mirror / आईना", "Clock / घड़ी", "Book / किताब", "Bottle / बोतल"],
    answer: "Mirror / आईना"
}



];