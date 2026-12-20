# Chimanlal Bartan Store - Website (Phase 1)

Isme abhi hai: Home, About Us, Contact Us (seedha WhatsApp), Login/Sign Up (design),
Wishlist, Cart, Search aur tairta hua WhatsApp button.

## Folder ka dhaancha (sirf zaroori cheezein)

```
chimanlal-bartan-store/
├── app/                  <- website ke pages
│   ├── layout.js         <- navbar + footer + WhatsApp button yahin judte hain
│   ├── globals.css       <- poora design (rang, font) yahin hai
│   ├── page.js           <- HOME page
│   ├── about/page.js     <- ABOUT US page
│   ├── login/page.js     <- LOGIN / SIGN UP page
│   ├── wishlist/page.js  <- WISHLIST page
│   ├── cart/page.js      <- CART page
│   └── search/page.js    <- SEARCH natija page
├── components/           <- chhote hisse (Navbar, Footer, Video, Banner ...)
├── data/siteData.js      <- SAB KUCH BADALNE KI FILE (naam, number, address, products)
├── public/
│   ├── images/           <- apni photos yahan daalein
│   └── videos/           <- apni video yahan daalein
└── package.json          <- project ki list (ise na chhedein)
```

## Pehli baar chalane ke steps

1. **Node.js install karein**: https://nodejs.org kholein, "LTS" wala button dabayein,
   download hui file chalayein, har jagah Next dabate jayein.
2. **VS Code install karein** (code likhne ka free software): https://code.visualstudio.com
3. Is zip ko **Extract** karein (right click -> Extract All). Ek folder `chimanlal-bartan-store` banega.
4. VS Code kholein -> **File -> Open Folder** -> `chimanlal-bartan-store` chunein.
5. VS Code mein upar **Terminal -> New Terminal** dabayein.
6. Terminal mein ye likh kar Enter dabayein (2-3 minute lagenge, sirf pehli baar):
   ```
   npm install
   ```
7. Phir ye likhein:
   ```
   npm run dev
   ```
8. Browser mein kholein: **http://localhost:3000** - aapki website dikh jayegi.
   Band karne ke liye terminal mein `Ctrl + C` dabayein.

## Cheezein kaise badlein

| Kya badalna hai | Kahan |
|---|---|
| Naam, number, address, Instagram, email | `data/siteData.js` (upar ke hisse mein) |
| Home ka video | `public/videos/` mein daalein + `data/siteData.js` ka `heroVideo` |
| Founders ki photo aur naam | photo `public/images/` mein daalein, phir `data/siteData.js` ke `founders` mein |
| Products (photo, naam, daam) | `data/siteData.js` ke neeche (`newInProducts`, `bestSellerProducts`) |
| Scrolling banner ke shabd | `data/siteData.js` ka `marqueeWords` |
| About Us ka likha hua | `data/siteData.js` ka `about` |
| Rang | `app/globals.css` ka sabse upar wala "1. RANG" hissa |

File save karte hi (Ctrl + S) browser mein badlav apne aap dikh jata hai.
