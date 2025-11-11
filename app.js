// This will hold all your recipes once loaded
let allRecipes = [];

// --- 1. Load the Recipe Data ---
// We do this as soon as the page loads
async function loadRecipes() {
    try {
        const response = await fetch('recipes.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        allRecipes = await response.json();
        console.log("Recipes loaded successfully!", allRecipes);
    } catch (error) {
        console.error("Could not load recipes:", error);
        alert("Error: Could not load recipes.json. Make sure the file is in the same folder and you are running a local server.");
    }
}

// --- 2. Helper function to flatten ingredient lists ---
// This turns the complex ingredient groups into one simple list
function getAllIngredients(recipe) {
    let ingredientsList = [];
    if (recipe.ingredients) {
        for (const group of recipe.ingredients) {
            if (group.items) {
                ingredientsList = ingredientsList.concat(group.items);
            }
        }
    }
    return ingredientsList;
}

// --- 3. The Main Function: Find Recipes ---
function findMatchingRecipes() {
    // A. Get pantry list from the <textarea>
    const pantryInput = document.getElementById('pantry-input').value;
    const myPantry = pantryInput.toLowerCase()
        .split(',')
        .map(item => item.trim()) // Remove whitespace
        .filter(item => item);     // Remove any empty strings

    if (myPantry.length === 0) {
        alert("Please enter some ingredients!");
        return;
    }

    // B. Score every recipe
    const scoredRecipes = [];
    for (const recipe of allRecipes) {
        const recipeIngredients = getAllIngredients(recipe);
        let matchCount = 0;
        let missingIngredients = [];

        // Check every required ingredient...
        for (const reqIngredient of recipeIngredients) {
            const reqIngredientLower = reqIngredient.toLowerCase();
            let hasIngredient = false;
            
            // ...against every item in our pantry
            for (const pantryItem of myPantry) {
                if (reqIngredientLower.includes(pantryItem)) {
                    hasIngredient = true;
                    break; // Found a match, stop checking pantry for this one
                }
            }

            if (hasIngredient) {
                matchCount++;
            } else {
                missingIngredients.push(reqIngredient);
            }
        }

        // Save the score
        scoredRecipes.push({
            title: recipe.title,
            url: recipe.url,
            match: matchCount,
            missing: missingIngredients,
            total: recipeIngredients.length
        });
    }

    // C. Sort the list by best match
    scoredRecipes.sort((a, b) => {
        // Primary sort: by highest match count
        if (a.match !== b.match) {
            return b.match - a.match;
        }
        // Secondary sort: by fewest missing ingredients
        return a.missing.length - b.missing.length;
    });

    // D. Display the results on the page
    displayResults(scoredRecipes.slice(0, 10)); // Show top 10
}

// --- 4. Helper function to show results in HTML ---
function displayResults(recipes) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = ''; // Clear old results

    if (recipes.length === 0) {
        resultsDiv.innerHTML = '<p>No matches found. Try adding more ingredients!</p>';
        return;
    }

    let html = '';
    for (const recipe of recipes) {
        html += `<div class="recipe-card">`;
        html += `<h4><a href="${recipe.url}" target="_blank">${recipe.title}</a></h4>`;

        if (recipe.missing.length === 0) {
            html += `<p class="perfect-match">✅ Perfect Match! You have all ${recipe.total} ingredients.</p>`;
        } else {
            html += `<p class="good-match">👍 Good Match! You have ${recipe.match} of ${recipe.total} ingredients.</p>`;
            // Only show missing items if it's a small, manageable list
            if (recipe.missing.length <= 4) {
                html += `<p><strong>Missing:</strong> ${recipe.missing.join(', ')}</p>`;
            } else {
                html += `<p><strong>Missing:</strong> ${recipe.missing.length} items (like ${recipe.missing[0]}, ${recipe.missing[1]}, etc.)</p>`;
            }
        }
        html += `</div>`;
    }
    resultsDiv.innerHTML = html;
}


// --- 5. Start Everything ---
// Add the click listener to the button
document.getElementById('find-recipes-btn').addEventListener('click', findMatchingRecipes);
// Load the recipes when the script runs
loadRecipes();