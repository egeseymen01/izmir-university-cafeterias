// Figma Page 3 · November 2026. Comparison prices refer to the pictured sets.
const universities = [
  {
    "id": "yasar",
    "name": "Yaşar University",
    "position": [
      625,
      180
    ],
    "price": "202,50 TL",
    "items": "4 menu Items",
    "change": "90,5",
    "repeat": "Etli kuru fasülye (3 Day)",
    "days": "19/21",
    "meat": "Meat / Minced Meat / Meatballs 10 - Chicken / Poultry 8 - Fish 2 day (1 Shared Day)",
    "services": "++++++"
  },
  {
    "id": "ege",
    "name": "Ege University",
    "position": [
      1655,
      184
    ],
    "price": "55 TL",
    "items": "4 menu Items",
    "change": "100",
    "days": "11/21",
    "meat": "Meat / Minced Meat / Meatballs 7 - Chicken / Poultry 3 - Fish 1 day",
    "services": "-++-++"
  },
  {
    "id": "deu",
    "name": "Dokuz Eylül University",
    "position": [
      2685,
      180
    ],
    "price": "65 TL",
    "items": "4-5 menu Items",
    "change": "100",
    "days": "10/21",
    "meat": "Meat / Minced Meat / Meatballs 5 - Chicken / Poultry 5 - Fish 0 day",
    "services": "-++--+"
  },
  {
    "id": "iyte",
    "name": "İzmir Institute of Technology",
    "position": [
      545,
      1566
    ],
    "price": "29,81 TL",
    "items": "4 menu Items",
    "change": "95,2",
    "repeat": "Etli kuru fasülye (2 Day)",
    "days": "21/21",
    "meat": "Meat / Minced Meat / Meatballs  16 - Chicken / Poultry 4 - Fish 1 day",
    "services": "-++--+"
  },
  {
    "id": "demokrasi",
    "name": "İzmir Democracy University",
    "position": [
      1285,
      1566
    ],
    "price": "45 TL",
    "items": "5 menu Items",
    "change": "97,6",
    "repeat": "Etli kuru fasülye (2 Day)",
    "days": "21/21",
    "meat": "Meat / Minced Meat / Meatballs 14 - Chicken / Poultry 6 - Fish 1 day",
    "services": "--??-?"
  },
  {
    "id": "bakircay",
    "name": "İzmir Bakırçay University",
    "position": [
      2025,
      1566
    ],
    "price": "53 TL",
    "items": "4 menu Items",
    "change": "95,2",
    "repeat": "Çıtır tavuk (2 Day)",
    "days": "12/21",
    "meat": "Meat / Minced Meat / Meatballs 5 - Chicken / Poultry 7 - Fish 0 day",
    "services": "-+??-+"
  },
  {
    "id": "ikcu",
    "name": "İzmir Katip Çelebi University",
    "position": [
      2765,
      1566
    ],
    "price": "45 TL",
    "items": "4 menu Items",
    "change": "95,2",
    "repeat": "Tavuk pirzola + garnitür (2 Day)",
    "days": "19/21",
    "meat": "Meat / Minced Meat / Meatballs 10 - Chicken / Poultry 9 - Fish 0 day",
    "services": "--?--+"
  },
  {
    "id": "ekonomi",
    "name": "İzmir University of Economics",
    "position": [
      3105,
      905
    ],
    "price": "130 TL",
    "items": "4 menu Items",
    "change": "100",
    "days": "18/21",
    "meat": "Meat / Minced Meat / Meatballs 9 - Chicken / Poultry 9 - Fish 0 day",
    "services": "-+?+-?"
  },
  {
    "id": "tinaztepe",
    "name": "İzmir Tınaztepe University",
    "position": [
      210,
      901
    ],
    "price": "300 TL?",
    "items": "5 menu Items",
    "change": "95,2",
    "repeat": "Arnavut tavuk (2 Day)",
    "days": "9/21",
    "meat": "Meat / Minced Meat / Meatballs 4 - Chicken / Poultry 5 - Fish 0 day",
    "services": "--?--?"
  }
];

const aboutText = "The purpose of this website is to help university students in Izmir better understand what meals are available in their university dining halls and what services and options are offered to them by providing clear and accessible information. By enabling students to communicate anonymously with one another, the platform aims to raise awareness among both students and universities while encouraging the establishment of consistent standards for university dining services.";
const examples = [
  {
    "title": "Izmir Katip Çelebi University",
    "body": "The pasta was as hard as a rock."
  },
  {
    "title": "Dokuz Eylül University",
    "body": "It was one of the best lentil soups I've ever had."
  },
  {
    "title": "Izmir University of Economics",
    "body": "They made the chicken taste like plastic. Cooking chicken isn't even that hard."
  },
  {
    "title": "Yaşar University",
    "body": "Looks like someone finally learned how to cook eggplant this time. The food was terrible last time.",
    "reply": "They always make the eggplant dish too spicy."
  },
  {
    "title": "Ege University",
    "body": "The food has been really good lately. Did they change the chef?",
    "reply": "Yes, the university hired a new chef last month."
  },
  {
    "title": "Yaşar University",
    "body": "The food is expensive, and the portions are very small."
  }
];
const captions = [
  "Information: University lunch prices and the number of dishes you can get for those prices.",
  "Information: How often main courses are repeated in university lunch menus over the course of a month.",
  "Information: The number of days meat, chicken, and fish appear on university lunch menus over the course of a month. If a day is labeled as “Shared Day,” it means that alternative meal options are available on the same day.",
  "Information: Click to view."
];
