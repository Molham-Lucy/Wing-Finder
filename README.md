# 🐔 Wing Recipe Finder

This is a "silly little project" that helps you figure out which [Sanderson Farms](https://sandersonfarms.com/) wing recipes you can make with the ingredients you already have in your pantry.

It works by reading from a `recipes.json` file (which contains scraped recipe data) and comparing the ingredients list against a list of items you provide.

## ✨ Features

  * **Pantry Checker:** Lets you enter your pantry ingredients as a comma-separated list.
  * **Recipe Scoring:** Scores and ranks all recipes based on how many of the required ingredients you have.
  * **Best Match:** Displays a "best match" list, showing you what you can make.
  * **Missing Items:** For good matches, it tells you what ingredients you're still missing.
  * **Direct Links:** Provides direct links to the original recipes on the Sanderson Farms website.

## 💻 Tech Stack

This is a simple, "quick and dirty" front-end application that uses:

  * **HTML:** For the basic page structure.
  * **CSS:** For some light styling.
  * **Vanilla JavaScript:** For all the logic (loading data, matching ingredients, and displaying results).
  * **`recipes.json`:** A static JSON file that acts as the "database" for all the recipes.

## 🚀 How to Run This Project

You **cannot** just open the `index.html` file in your browser.

Because this app uses JavaScript (`fetch`) to load the `recipes.json` file, your browser's security rules (CORS policy) will block it from working if you open it directly from your computer's file system.

**You must run it from a simple local web server.** The easiest way is using Python.

-----

### Step-by-Step Instructions

1.  **Clone this repository** (or just make sure all the files are in one folder).

2.  **Open your terminal** (Command Prompt, PowerShell, or Terminal) and navigate to this project's folder.

3.  **Run one of the following commands** (depending on your Python version):

      * **For Python 3:**

        ```bash
        python -m http.server
        ```

      * **For Python 2:**

        ```bash
        python -m SimpleHTTPServer
        ```

4.  Your terminal will show a message like `Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/)`.

5.  **Open your web browser** and go to this address:
    [**http://localhost:8000**](https://www.google.com/search?q=http://localhost:8000)

Your app should now be running perfectly\!

## 📁 File Structure

```text
/
├── index.html       (The main HTML page)
├── style.css        (All the styles)
├── app.js           (The application logic)
└── recipes.json     (The recipe data)
├── wing_recipes.py  (The Python script to scrape data)
└── urls.txt         (List of recipe URLs to scrape)
```

## ⚠️ A Note on Matching

This was built for fun\! The ingredient matching is very basic. It works by converting everything to lowercase and checking if a recipe's ingredient string (`"1/2 cup extra virgin olive oil"`) *includes* a word from your pantry list (`"olive oil"`). It's not perfect, but it's silly\!

## ⚙️ Updating the Recipe Data (recipes.json) 

The recipes.json file contains all the recipe data scraped from the Sanderson Farms website. If you want to refresh this data or add new recipes, you can re-run the Python web scraper (wing_recipes.py). 

### Prerequisites 
* Python 3.x must be installed on your system.

### Setup Instructions (for a new computer)
1. Install Required Libraries:
    * Open your terminal and run the following command to install the necessary Python libraries:
    
    ```bash
    # 1. Install the Python libraries
    pip install beautifulsoup4
    pip install playwright
    ```

2. Install Browser Binaries for Playwright:
    * Playwright needs to download its own sandboxed browser instances. Run this command in your terminal:
    
    ``` bash
    playwright install
    ```

### Running the Scraper

1. **Edit urls.txt**: Add or remove any recipe URLs you want to scrape. Make sure there is one URL per line.
2. **Run the script**: Navigate to the project folder in your terminal and execute the script:

```bash
python wing_recipes.py
```
The script will visit each URL, scrape the recipe details, and overwrite the recipes.json file with the new data.