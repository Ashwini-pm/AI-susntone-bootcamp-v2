---
title: "What Is an API, Really"
category: "Day 2 · Build with AI"
module: "Day 2: Build with AI"
readTime: "15 min read"
order: 2
summary: "Zomato doesn't own a satellite. Neither does Uber. So how do they all show you a live map? Meet the waiter of the software world."
video: "https://youtu.be/zkCHDeo1SWI"
quiz:
  - q: "Zomato, Swiggy, Ola, and Uber all show you live maps. What's actually happening?"
    options:
      - "Each company launched its own mapping satellite"
      - "They all call a maps API (like Google Maps), using Google's mapping capability without building it"
      - "They share one secret government satellite"
      - "The maps are static screenshots updated weekly"
    answer: 1
    explanation: "Nobody launches a satellite to show a map. Google built the mapping system once and exposes it through an API; everyone else just asks for what they need."
  - q: "In the restaurant analogy, what plays the role of the API?"
    options:
      - "The customer"
      - "The kitchen"
      - "The waiter"
      - "The menu card"
    answer: 2
    explanation: "The waiter carries your order to the kitchen and the food back to you. You never enter the kitchen, never learn the recipe. The API is that reliable middleman between two pieces of software."
  - q: "For our jewellery catalog: page opens, products appear. Map the parts. The Lovable webpage, the Google Sheets API, and the Google Sheet are, in order:"
    options:
      - "Kitchen, waiter, customer"
      - "Customer, waiter, kitchen"
      - "Waiter, customer, kitchen"
      - "Customer, kitchen, waiter"
    answer: 1
    explanation: "The webpage orders (customer), the Sheets API carries the request and the data (waiter), the sheet holds the products (kitchen)."
  - q: "The client marks a necklace out of stock in the Google Sheet at 5 PM. A customer opens the catalog at 5:02 PM. What do they see, and why?"
    options:
      - "The necklace still in stock; the site updates weekly"
      - "An error page, because the sheet changed"
      - "The necklace shown as out of stock, because every page-open requests fresh data through the API"
      - "Nothing changes until a developer redeploys the site"
    answer: 2
    explanation: "Every page-open is a fresh order: the page asks the API, the API reads the sheet's current state, the response renders. Edit the sheet, and the very next visitor sees it."
  - q: "Which of these are you almost certainly using an API for, in apps you already have?"
    options:
      - "A weather app showing tomorrow's forecast"
      - "A cab app showing your driver moving on a map"
      - "Your phone's calculator doing 2 + 2"
      - "A payment app checking your bank balance"
    answer: [0, 1, 3]
    multi: true
    explanation: "Weather data, live maps, and bank balances all live in someone else's system, reached through APIs. The calculator needs nobody's help: no API, just math on your phone."
  - q: "Your app needs to show a user their saved notes. Which of REST's four words does the request use?"
    options:
      - "POST"
      - "GET"
      - "PUT"
      - "DELETE"
    answer: 1
    explanation: "GET brings data out. POST sends new data in, PUT replaces existing data, DELETE removes it. Our catalog page-open is a GET too: bring me the products."
---

At the end of the last resource we left one thread hanging: our jewellery catalog looks perfect, but the products need to come from the client's Google Sheet, live, every time the page opens. Webpage on one side, spreadsheet on the other. What connects them?

The answer runs basically the entire modern internet, and you already use it a hundred times a day without knowing its name.

## Start with a question

When Zomato, Swiggy, Ola, and Uber all show you a live map with your location and a moving route... does each of those companies have its own satellite in space, photographing the earth?

Obviously not. Four food-and-cab companies did not each build a space program.

What actually happens: **Google already built the whole mapping system** (satellites, road data, live traffic) and makes that capability available to other companies through an **API**. Zomato doesn't know how satellite imaging works. It doesn't need to. It just knows how to ASK Google's API for a map, and the API hands one back. Every time. In a predictable format.

> An API (Application Programming Interface) is a contract that lets one piece of software ask another piece of software for data or work, without knowing how that other system works inside.

One line shorter: **an API lets you use someone else's capability without building it yourself.** You just need to know how to ask correctly.

## The waiter

Here's the analogy that makes it stick permanently:

You're at a restaurant. You do NOT walk into the kitchen and start cooking. You tell the waiter your order, the waiter goes to the kitchen, the kitchen cooks, and the waiter brings the dish back to your table. You never see the kitchen. You never learn the recipe. You just order in the format the menu allows, and food reliably arrives.

![Three matching rows: in a restaurant the customer orders through the waiter who talks to the kitchen; in software the frontend app asks the API which talks to the server or database; in our catalog the Lovable webpage asks the Google Sheets API which reads the client's Google Sheet.](/assets/day2/api-waiter.png)

| Software world | Restaurant world |
| --- | --- |
| Your app (the frontend) | The customer at the table |
| The API | The waiter |
| The request | You telling the waiter your order |
| The server / database | The kitchen |
| The response | The waiter bringing your food |

That's the whole concept. Two pieces of software, one reliable middleman, zero need to know each other's internals.

## The waiter speaks four words

How do you "order correctly"? The standard API of the internet speaks a tiny language. Four words, that's the whole menu:

- **GET**: bring me data ("show me the products")
- **POST**: send new data in ("save this new order")
- **PUT**: replace existing data ("update this price")
- **DELETE**: remove it ("delete this product")

This four-word style is called a **REST API**, and it runs most of the internet. Our catalog's every page-open is a GET: "bring me all rows where Active = YES." When we add a WhatsApp order feature later, saving an order will be a POST. Same waiter, different words.

Drop "REST API" and its four words correctly in an interview and watch the interviewer's eyebrows move.

> **Fun fact you'll never unsee:** a single app usually talks to MORE than one waiter. While you tap around Zomato, a second API quietly carries a copy of your taps to analytics tools like Mixpanel: which screens you love, which buttons you ignore, where you give up and leave. That's how apps decide what to build next. You've been filling those data pools your whole life. Today you find out you were the water.

## Back to our catalog

Map it onto the jewellery project: the **Lovable webpage is the customer**, the **Google Sheets API is the waiter**, and the **client's Google Sheet is the kitchen** where all the product data lives.

![The five-step data flow: a customer opens the catalog page, the page sends a request to the Google Sheets API, the API fetches only rows where Active equals YES, the fresh data comes back as the response, and the page renders the product cards. Client edits the sheet and the next page-open shows it, with no developer needed.](/assets/day2/catalog-dataflow.png)

Follow one page-open through the system:

1. A customer taps the catalog link
2. The page sends a request through the API to the Google Sheet
3. The API fetches the current rows where **Active = YES**
4. The data comes back as the response: names, prices, stock, discounts, image links
5. The page renders the product cards from that data

Now the payoff, and this is the entire business value of the build: the client's team adds a product, changes a price, marks a necklace out of stock, **just by editing the spreadsheet**. The very next page-open pulls the latest version through the API. No developer. No code change. No redeployment. The spreadsheet is the admin panel.

## Spot the waiter (do this now)

The fastest way to make this concept permanent: find the APIs hiding in apps you already use.

1. Pick 3 apps from your phone
2. For each, ask: "what data is this showing that this company definitely did not build itself?"
3. Name the likely waiter

Some starters:

- Weather app → not running its own weather stations → weather API
- Cab app → not drawing its own maps → maps API
- Payment app showing your bank balance → not your bank → your bank's API
- Cricket score app → nobody from that app is sitting in the stadium → sports data API

✅ Checkpoint: you can name the "waiter" in 3 apps on your phone and say in one sentence what each one fetches.

😵 Stuck on an app? Ask the question in reverse: "if this company had to build EVERYTHING it shows, what would be absurd for them to build?" That absurd thing is arriving through an API.

## Lock it in

```flashcards
API :: Application Programming Interface: a contract that lets one piece of software ask another for data or work, without knowing its internals. Use someone else's capability, don't rebuild it. :: the core definition
The waiter :: The API in the restaurant analogy: carries your order to the kitchen and the dish back. You never enter the kitchen; you just order correctly. :: the analogy to remember
Request & response :: The request is your order ("give me all products where Active = YES"), the response is the dish arriving: fresh data in a predictable format, every time you ask. :: order in, dish out
REST's four words :: GET (bring me data), POST (send new data in), PUT (replace existing data), DELETE (remove it). The standard API language of the internet. Our page-open is a GET. :: the waiter's vocabulary
Server / database :: The kitchen: where the data actually lives and the work actually happens. Our catalog's kitchen is a Google Sheet the client's team edits. :: behind the door
Sheet-as-admin-panel :: Because the page fetches sheet data through the API on every open, editing the spreadsheet IS updating the website. No developer, no redeploy. :: why the client smiles
```

## What to carry forward

- No app builds everything it shows you. Maps, weather, payments, scores: it's APIs all the way down.
- API = waiter. Frontend orders, kitchen cooks, waiter carries. Nobody enters the kitchen.
- Our catalog reads the client's Google Sheet through the Sheets API on every page-open, which is exactly why non-technical staff can run the whole store from a spreadsheet.
- Next session: we wire the Google Sheets API into the live catalog and watch the data flow end to end.
