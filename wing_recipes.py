# Python Script to get Chicken Wing Recipies from Sanderson Farms
from playwright.sync_api import sync_playwright
import time
import json
from bs4 import BeautifulSoup

def parse_recipe_data(html_content, url):
  """Parses the HTML content of a recipe page and returns a dictionary of the data."""
  soup = BeautifulSoup(html_content, 'html.parser')
  recipe_data = {'url': url}

  # 1. Get Recipe Title
  title_element = soup.find('h1', class_='p-name')
  if title_element:
    recipe_data['title'] = title_element.text.strip()
  else:
    # If we can't find the title, we probably didn't get the right page.
    return None
    
  # 2. Get Servings (and other info)
  recipe_data['info'] = {}
  info_wrapper = soup.find('div', class_='info_wrapper_recipe')
  if info_wrapper:
    info_items = info_wrapper.find_all('div', class_='info-item')
    for item in info_items:
        top = item.find('div', class_='top-info').text.strip()
        middle = item.find('div', class_='middle-info').text.strip()
        bottom = item.find('div', class_='bottom-info').text.strip()
        recipe_data['info'][top] = f"{middle} {bottom}".strip()

  # 3. Get Ingredients
  recipe_data['ingredients'] = []
  ingredients_section = soup.find('div', class_='singles_recipes_ingredients')
  if ingredients_section:
    ingredient_groups = ingredients_section.find_all('div', class_='list-items-wrapper')
    for group in ingredient_groups:
        group_data = {}
        heading = group.find('h3')
        if heading:
            group_data['group_name'] = heading.text.strip()
        
        ingredients = group.find_all('p', class_='ingredient-line')
        group_data['items'] = [ing.text.strip() for ing in ingredients]
        recipe_data['ingredients'].append(group_data)

  # 4. Get Directions
  recipe_data['directions'] = []
  directions_section = soup.find('div', class_='singles_recipes_directions')
  if directions_section:
    direction_groups = directions_section.find_all('div', class_='list-items-wrapper')
    for group in direction_groups:
        group_data = {}
        heading = group.find('h3')
        if heading:
            group_data['group_name'] = heading.text.strip()
        
        steps = [p.text.strip() for p in group.find_all('p')]
        group_data['steps'] = steps
        recipe_data['directions'].append(group_data)
  
  return recipe_data

def main():
  try:
    with open('urls.txt', 'r') as f:
      urls = [line.strip() for line in f if line.strip()]
  except FileNotFoundError:
    print("Error: 'urls.txt' not found. Please create it and add URLs.")
    return

  all_recipes_data = []
  with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    
    for url in urls:
      print(f"Scraping: {url}")
      page = browser.new_page()
      try:
        page.goto(url, wait_until='domcontentloaded', timeout=60000)
        page.wait_for_selector('h1.p-name', timeout=30000)
        html_content = page.content()
        
        recipe = parse_recipe_data(html_content, url)
        if recipe:
          all_recipes_data.append(recipe)
          print("  -> Success!")
        else:
          print("  -> Failed to parse recipe data.")

      except Exception as e:
        print(f"  -> Failed to scrape {url}. Error: {e}")
      finally:
        page.close()
        # --- POLITENESS DELAY ---
        print("Waiting 10 seconds...")
        time.sleep(10)

    browser.close()

  # Write all the collected data to a JSON file
  with open('recipes.json', 'w', encoding='utf-8') as f:
    json.dump(all_recipes_data, f, ensure_ascii=False, indent=4)

  print(f"\nFinished! Successfully saved {len(all_recipes_data)} recipes to 'recipes.json'.")

if __name__ == "__main__":
  main()