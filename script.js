// ========================================
// Smart Recipe Generator - JavaScript
// ========================================

// ========================================
// Recipe Database
// ========================================
const recipeDatabase = {
    // All available ingredients
    ingredients: [
        'tomato', 'onion', 'garlic', 'ginger', 'potato', 'carrot', 'cabbage', 'cauliflower',
        'paneer', 'tofu', 'chicken', 'mutton', 'fish', 'egg', 'shrimp', 'prawns',
        'rice', 'wheat', 'flour', 'bread', 'pasta', 'noodles', 'quinoa',
        'milk', 'cream', 'butter', 'cheese', 'yogurt',
        'banana', 'apple', 'mango', 'strawberry', 'grapes',
        'chickpeas', 'lentils', 'dal', 'beans', 'peas',
        'spinach', 'lettuce', 'cucumber', 'tomato', 'bell pepper',
        'sugar', 'honey', 'salt', 'pepper', 'turmeric', 'cumin', 'coriander',
        'oil', 'ghee', 'soy sauce', 'vinegar', 'lemon', 'egg', 'fish', 'shrimp', 'chicken', 'mutton', 
        'paneer', 'tofu', 'milk', 'cream', 'cheese', 'yogurt',
    ],
    
    // Ingredient swaps
    swaps: {
        'butter': 'oil or ghee',
        'paneer': 'tofu or cottage cheese',
        'milk': 'almond milk or coconut milk',
        'sugar': 'honey or jaggery',
        'cream': 'coconut cream or yogurt',
        'cheese': 'nutritional yeast or tofu',
        'egg': 'flax egg or banana (for baking)',
        'wheat flour': 'almond flour or oat flour',
        'rice': 'quinoa or cauliflower rice',
        'pasta': 'zucchini noodles or whole wheat pasta',
        'soy sauce': 'tamari or coconut aminos',
        'vegetable oil': 'coconut oil or olive oil',
        'ghee': 'butter or margarine',
        'chillyflakes': 'paprika or cayenne pepper',
        'garam masala': 'curry powder or all-spice',
        'cumin': 'caraway seeds or coriander',
        'coriander': 'cilantro or parsley',
        'turmeric': 'saffron or annatto',
        'lemon': 'lime or vinegar',
        'salt': 'soy sauce or miso paste',
        'honey': 'maple syrup or agave nectar',
        'yogurt': 'sour cream or coconut yogurt',
        'coconut milk': 'almond milk or regular milk',
        'almond milk': 'coconut milk or regular milk',
        'tofu': 'paneer or tempeh',
        'chicken': 'tofu or seitan',
        'mutton': 'seitan or jackfruit',
        'fish': 'tofu or tempeh',
        'shrimp': 'tofu or tempeh',
        'prawns': 'tofu or tempeh',
        'wheat flour': 'almond flour or oat flour',
    }, 
    
    // Recipe database with multiple variations
    recipes: [
        // Paneer recipes
        {
            ingredients: ['paneer', 'tomato'],
            title: 'Paneer Tomato Curry',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Cut paneer into cubes and set aside.',
                'Heat oil in a pan. Add cumin seeds and let them splutter.',
                'Add chopped tomatoes and cook until soft.',
                'Add ginger-garlic paste and cook for 2 minutes.',
                'Add garam masala, salt, and sugar.',
                'Add paneer cubes and simmer for 10 minutes.',
                'Finish with cream and garnish with coriander.',
                'Serve hot with naan or rice.'
            ],
            time: 30,
            difficulty: 'Easy',
            calories: 320,
            servings: 2
        },
        {
            ingredients: ['paneer', 'onion'],
            title: 'Paneer Bhuna',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Slice onions and cut paneer into cubes.',
                'Heat ghee in a kadhai. Fry paneer until golden.',
                'Remove paneer. In same oil, sauté onions until brown.',
                'Add tomatoes, ginger, garlic paste.',
                'Add spices: turmeric, red chili, coriander powder.',
                'Add paneer and cook on high flame for 5 minutes.',
                'Add kasuri methi and cream.',
                'Serve with roti or paratha.'
            ],
            time: 35,
            difficulty: 'Medium',
            calories: 350,
            servings: 2
        },
        {
            ingredients: ['paneer', 'spinach'],
            title: 'Palak Paneer',
            cuisine: 'Indian',
            instructions: [
                'Blanch spinach in hot water for 2 minutes.',
                'Cool spinach in ice water and blend to paste.',
                'Cut paneer into cubes and set aside.',
                'Heat oil, add cumin seeds and bay leaf.',
                'Add onion paste and cook until golden.',
                'Add tomato paste and spices.',
                'Add spinach puree and cook for 10 minutes.',
                'Add paneer and cream. Simmer for 5 minutes.',
                'Serve hot with roti or naan.'
            ],
            time: 40,
            difficulty: 'Medium',
            calories: 340,
            servings: 3
        },
        
        // Egg recipes
        {
            ingredients: ['egg', 'onion'],
            title: 'Egg Bhurji',
            cuisine: 'Indian',
            mealType: 'breakfast',
            instructions: [
                'Beat eggs with salt and pepper.',
                'Heat oil in a pan. Add cumin seeds.',
                'Add chopped onions and sauté until translucent.',
                'Add green chilies and tomatoes.',
                'Pour beaten eggs and scramble.',
                'Add turmeric and red chili powder.',
                'Cook until eggs are fully set.',
                'Garnish with coriander and serve with bread.'
            ],
            time: 15,
            difficulty: 'Easy',
            calories: 220,
            servings: 2
        },
        {
            ingredients: ['egg', 'tomato'],
            title: 'Egg Tomato Curry',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Boil eggs and cut into halves.',
                'Heat oil. Add cumin seeds and bay leaf.',
                'Add onion paste and cook until golden.',
                'Add tomato puree and cook for 5 minutes.',
                'Add spices and water for gravy.',
                'Add boiled eggs and simmer for 10 minutes.',
                'Finish with cream and kasuri methi.',
                'Serve with rice or naan.'
            ],
            time: 30,
            difficulty: 'Easy',
            calories: 280,
            servings: 2
        },
        
        // Rice recipes
        {
            ingredients: ['rice', 'vegetables'],
            title: 'Vegetable Fried Rice',
            cuisine: 'Chinese',
            mealType: 'lunch',
            instructions: [
                'Cook rice and let it cool (preferably day old).',
                'Heat oil in a wok on high flame.',
                'Add garlic and ginger, stir for 30 seconds.',
                'Add chopped vegetables (carrot, beans, peas).',
                'Stir fry for 3-4 minutes.',
                'Add soy sauce and salt.',
                'Add rice and toss well.',
                'Finish with sesame oil and spring onions.',
                'Serve hot.'
            ],
            time: 25,
            difficulty: 'Easy',
            calories: 320,
            servings: 2
        },
        {
            ingredients: ['rice', 'chicken'],
            title: 'Chicken Biryani',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Marinate chicken with yogurt and spices for 1 hour.',
                'Soak rice for 30 minutes. Boil until 70% done.',
                'In a heavy pot, layer marinated chicken.',
                'Add a layer of boiled rice.',
                'Sprinkle fried onions, mint, and saffron milk.',
                'Cover with tight lid and cook on low flame.',
                'Let it dum for 20 minutes.',
                'Mix gently and serve with raita.'
            ],
            time: 60,
            difficulty: 'Hard',
            calories: 450,
            servings: 4
        },
        
        // Banana recipes
        {
            ingredients: ['banana', 'milk'],
            title: 'Banana Smoothie',
            cuisine: 'American',
            mealType: 'breakfast',
            instructions: [
                'Peel and slice ripe bananas.',
                'Add bananas to blender.',
                'Pour in cold milk.',
                'Add honey or sugar to taste.',
                'Blend until smooth and creamy.',
                'Pour into glasses.',
                'Serve immediately.'
            ],
            time: 5,
            difficulty: 'Easy',
            calories: 180,
            servings: 2
        },
        {
            ingredients: ['banana', 'bread'],
            title: 'Banana Bread',
            cuisine: 'American',
            mealType: 'breakfast',
            instructions: [
                'Preheat oven to 180°C (350°F).',
                'Mash ripe bananas in a bowl.',
                'Mix melted butter, sugar, and eggs.',
                'Add mashed bananas and vanilla.',
                'Mix flour, baking soda, and salt.',
                'Pour into greased loaf tin.',
                'Bake for 60 minutes.',
                'Cool before slicing.'
            ],
            time: 75,
            difficulty: 'Medium',
            calories: 250,
            servings: 8
        },
        
        // Potato recipes
        {
            ingredients: ['potato', 'onion'],
            title: 'Aloo Pyaz',
            cuisine: 'Indian',
            mealType: 'lunch',
            instructions: [
                'Cube potatoes and slice onions.',
                'Heat oil in a pan. Add cumin seeds.',
                'Add onions and sauté until golden.',
                'Add potatoes and mix well.',
                'Add turmeric, red chili, and coriander powder.',
                'Add salt and cover to cook.',
                'Stir occasionally until potatoes are tender.',
                'Garnish with coriander and serve.'
            ],
            time: 25,
            difficulty: 'Easy',
            calories: 220,
            servings: 2
        },
        
        // Dal recipes
        {
            ingredients: ['dal', 'onion'],
            title: 'Dal Tadka',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Wash dal and boil with turmeric.',
                'Cook until dal is soft and mushy.',
                'For tadka: heat ghee in small pan.',
                'Add cumin seeds, garlic, and dried chilies.',
                'Pour tadka over cooked dal.',
                'Add salt and mix well.',
                'Simmer for 5 minutes.',
                'Serve hot with rice or roti.'
            ],
            time: 30,
            difficulty: 'Easy',
            calories: 200,
            servings: 3
        },
        
        // Chicken recipes
        {
            ingredients: ['chicken', 'onion'],
            title: 'Chicken Curry',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Cut chicken into pieces and marinate.',
                'Heat oil in a pot. Add whole spices.',
                'Add onions and cook until golden.',
                'Add ginger-garlic paste.',
                'Add tomatoes and cook until oil separates.',
                'Add marinated chicken and cook.',
                'Add water and simmer for 30 minutes.',
                'Finish with cream and garam masala.',
                'Serve with rice or bread.'
            ],
            time: 45,
            difficulty: 'Medium',
            calories: 380,
            servings: 4
        },
        
        // Vegetable recipes
        {
            ingredients: ['vegetables', 'pasta'],
            title: 'Veggie Pasta',
            cuisine: 'Italian',
            mealType: 'lunch',
            instructions: [
                'Cook pasta according to package directions.',
                'Heat olive oil in a pan.',
                'Add garlic and vegetables.',
                'Sauté until tender.',
                'Add tomato sauce and Italian herbs.',
                'Toss cooked pasta with vegetables.',
                'Add parmesan and mix well.',
                'Serve hot.'
            ],
            time: 25,
            difficulty: 'Easy',
            calories: 350,
            servings: 2
        },
        
        // More combinations
        {
            ingredients: ['tofu', 'soy sauce'],
            title: 'Stir-Fried Tofu',
            cuisine: 'Chinese',
            mealType: 'lunch',
            instructions: [
                'Press and cube tofu.',
                'Heat oil in a wok.',
                'Fry tofu until golden.',
                'Add ginger and garlic.',
                'Add soy sauce and vegetables.',
                'Stir fry for 5 minutes.',
                'Add cornstarch slurry.',
                'Serve with rice.'
            ],
            time: 20,
            difficulty: 'Easy',
            calories: 250,
            servings: 2
        },
        {
            ingredients: ['mango', 'milk'],
            title: 'Mango Lassi',
            cuisine: 'Indian',
            mealType: 'breakfast',
            instructions: [
                'Cut ripe mango into pieces.',
                'Add mango to blender.',
                'Add yogurt and milk.',
                'Add sugar or honey.',
                'Blend until smooth.',
                'Pour into glasses.',
                'Serve chilled.'
            ],
            time: 5,
            difficulty: 'Easy',
            calories: 200,
            servings: 2
        },
        {
            ingredients: ['chickpeas', 'onion'],
            title: 'Chana Masala',
            cuisine: 'Indian',
            mealType: 'lunch',
            instructions: [
                'Soak and boil chickpeas.',
                'Heat oil in a pan. Add cumin seeds.',
                'Add onions and cook until golden.',
                'Add tomato paste and spices.',
                'Add cooked chickpeas.',
                'Add water and simmer.',
                'Finish with amchur and garam masala.',
                'Serve with bhature or rice.'
            ],
            time: 40,
            difficulty: 'Medium',
            calories: 300,
            servings: 3
        },
        {
            ingredients: ['fish', 'tomato'],
            title: 'Fish Curry',
            cuisine: 'Indian',
            mealType: 'dinner',
            instructions: [
                'Cut fish into pieces.',
                'Heat oil. Add mustard seeds.',
                'Add onions and sauté.',
                'Add tomatoes and cook.',
                'Add spices and water.',
                'Add fish pieces.',
                'Simmer for 10 minutes.',
                'Serve with rice.'
            ],
            time: 30,
            difficulty: 'Medium',
            calories: 280,
            servings: 2
        },
        {
            ingredients: ['shrimp', 'garlic'],
            title: 'Garlic Shrimp',
            cuisine: 'Mediterranean',
            mealType: 'dinner',
            instructions: [
                'Clean and devein shrimp.',
                'Heat butter in a pan.',
                'Add minced garlic.',
                'Add shrimp and cook.',
                'Add white wine.',
                'Season with salt and pepper.',
                'Finish with parsley.',
                'Serve with bread.'
            ],
            time: 15,
            difficulty: 'Easy',
            calories: 220,
            servings: 2
        },
        {
            ingredients: ['bread', 'milk'],
            title: 'Bread Pudding',
            cuisine: 'American',
            mealType: 'dessert',
            instructions: [
                'Cut bread into cubes.',
                'Mix milk, eggs, sugar, vanilla.',
                'Pour mixture over bread.',
                'Add raisins and nuts.',
                'Bake at 180°C for 40 minutes.',
                'Serve warm with sauce.'
            ],
            time: 50,
            difficulty: 'Medium',
            calories: 320,
            servings: 4
        }
    ],
    
    // Surprise recipes (Indian)
    surpriseRecipes: [
        { ingredients: 'chicken, onion, tomato, garam masala, cream', mealType: 'dinner', time: '45', dietary: 'none' },
        { ingredients: 'paneer, onion, tomato, kasuri methi, cream', mealType: 'dinner', time: '30', dietary: 'vegetarian' },
        { ingredients: 'aloo, onion, tomato, garam masala, ginger', mealType: 'lunch', time: '30', dietary: 'vegetarian' },
        { ingredients: 'chickpeas, onion, tomato, garam masala', mealType: 'dinner', time: '40', dietary: 'vegan' },
        { ingredients: 'paneer, spinach, onion, tomato, cream', mealType: 'dinner', time: '35', dietary: 'vegetarian' },
        { ingredients: 'rice, dal, onion, garlic, curry leaves', mealType: 'lunch', time: '30', dietary: 'none' },
        { ingredients: 'idli, sambar, coconut chutney', mealType: 'breakfast', time: '20', dietary: 'vegetarian' },
        { ingredients: 'dosa, potato, onion, coconut chutney', mealType: 'breakfast', time: '25', dietary: 'vegetarian' },
        { ingredients: 'fish, coconut, onion, tomato, curry leaves', mealType: 'dinner', time: '35', dietary: 'none' },
        { ingredients: 'pav, potato, onion, tomato, pav bhaji masala', mealType: 'lunch', time: '25', dietary: 'vegetarian' },
        { ingredients: 'dal, onion, tomato, garlic, cumin', mealType: 'dinner', time: '30', dietary: 'vegan' },
        { ingredients: 'mix vegetables, paneer, onion, tomato', mealType: 'dinner', time: '35', dietary: 'vegetarian' },
        { ingredients: 'basmati rice, chicken, onion, yogurt, saffron', mealType: 'dinner', time: '60', dietary: 'none' },
        { ingredients: 'poha, onion, potato, mustard, curry leaves', mealType: 'breakfast', time: '15', dietary: 'vegan' },
        { ingredients: 'upma, rava, onion, tomato, curry leaves', mealType: 'breakfast', time: '20', dietary: 'vegetarian' },
        { ingredients: 'besan, sugar, ghee, cardamom, nuts', mealType: 'dessert', time: '30', dietary: 'vegetarian' },
        { ingredients: 'rice, milk, sugar, cardamom, saffron', mealType: 'dessert', time: '45', dietary: 'vegetarian' }
    ]
};

// ========================================
// State
// ========================================
let currentRecipe = null;
let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || [];
let ingredientList = [];

// ========================================
// DOM Elements
// ========================================
const elements = {
    darkModeBtn: document.getElementById('darkModeBtn'),
    scrollToInput: document.getElementById('scrollToInput'),
    ingredients: document.getElementById('ingredients'),
    addIngredientBtn: document.getElementById('addIngredientBtn'),
    ingredientTags: document.getElementById('ingredientTags'),
    suggestionsDropdown: document.getElementById('suggestionsDropdown'),
    mealType: document.getElementById('mealType'),
    dietary: document.getElementById('dietary'),
    generateRecipeBtn: document.getElementById('generateRecipeBtn'),
    surpriseBtn: document.getElementById('surpriseBtn'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    recipeOutput: document.getElementById('recipeOutput'),
    closeRecipeBtn: document.getElementById('closeRecipeBtn'),
    recipeTitle: document.getElementById('recipeTitle'),
    recipeDescription: document.getElementById('recipeDescription'),
    cuisineType: document.getElementById('cuisineType'),
    recipeMealType: document.getElementById('recipeMealType'),
    recipeTime: document.getElementById('recipeTime'),
    recipeDifficulty: document.getElementById('recipeDifficulty'),
    recipeServings: document.getElementById('recipeServings'),
    recipeCalories: document.getElementById('recipeCalories'),
    ingredientsList: document.getElementById('ingredientsList'),
    instructionsList: document.getElementById('instructionsList'),
    swapGrid: document.getElementById('swapGrid'),
    substitutesList: document.getElementById('substitutesList'),
    saveRecipeBtn: document.getElementById('saveRecipeBtn'),
    shareRecipeBtn: document.getElementById('shareRecipeBtn'),
    newRecipeBtn: document.getElementById('newRecipeBtn'),
    recommendationCards: document.getElementById('recommendationCards'),
    savedGrid: document.getElementById('savedGrid'),
    emptySavedState: document.getElementById('emptySavedState'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    dailyTitle: document.getElementById('dailyTitle'),
    dailyDesc: document.getElementById('dailyDesc'),
    dailyTime: document.getElementById('dailyTime'),
    dailyDifficulty: document.getElementById('dailyDifficulty'),
    dailyCuisine: document.getElementById('dailyCuisine'),
    makeDailyRecipe: document.getElementById('makeDailyRecipe')
};

// ========================================
// Module 1: Input Handler
// ========================================
function inputHandler() {
    // Add ingredient button
    elements.addIngredientBtn.addEventListener('click', addIngredient);
    
    // Enter key to add ingredient
    elements.ingredients.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addIngredient();
        }
    });
    
    // Autocomplete suggestions
    elements.ingredients.addEventListener('input', showSuggestions);
    
    // Click outside to close suggestions
    document.addEventListener('click', (e) => {
        if (!elements.ingredients.contains(e.target) && 
            !elements.suggestionsDropdown.contains(e.target)) {
            elements.suggestionsDropdown.classList.remove('active');
        }
    });
    
    // Scroll to input section
    elements.scrollToInput.addEventListener('click', () => {
        elements.ingredients.focus();
    });
}

function addIngredient() {
    const value = elements.ingredients.value.trim().toLowerCase();
    if (value && !ingredientList.includes(value)) {
        ingredientList.push(value);
        renderIngredientTags();
        elements.ingredients.value = '';
        elements.suggestionsDropdown.classList.remove('active');
    }
}

function renderIngredientTags() {
    elements.ingredientTags.innerHTML = ingredientList.map(ing => `
        <span class="ingredient-tag">
            ${ing}
            <span class="tag-remove" onclick="removeIngredient('${ing}')">×</span>
        </span>
    `).join('');
}

function removeIngredient(ingredient) {
    ingredientList = ingredientList.filter(i => i !== ingredient);
    renderIngredientTags();
}

function showSuggestions() {
    const value = elements.ingredients.value.toLowerCase();
    if (value.length < 1) {
        elements.suggestionsDropdown.classList.remove('active');
        return;
    }
    
    const matches = recipeDatabase.ingredients.filter(ing => 
        ing.toLowerCase().startsWith(value) && 
        !ingredientList.includes(ing.toLowerCase())
    ).slice(0, 6);
    
    if (matches.length > 0) {
        elements.suggestionsDropdown.innerHTML = matches.map(ing => `
            <div class="suggestion-item" onclick="selectSuggestion('${ing.toLowerCase()}')">
                ${ing}
            </div>
        `).join('');
        elements.suggestionsDropdown.classList.add('active');
    } else {
        elements.suggestionsDropdown.classList.remove('active');
    }
}

function selectSuggestion(ingredient) {
    if (!ingredientList.includes(ingredient)) {
        ingredientList.push(ingredient);
        renderIngredientTags();
    }
    elements.ingredients.value = '';
    elements.suggestionsDropdown.classList.remove('active');
}

// ========================================
// Module 2: Normalize Ingredients
// ========================================
function normalizeIngredients(input) {
    return input.split(',')
        .map(ing => ing.trim().toLowerCase())
        .filter(ing => ing.length > 0);
}

// ========================================
// Module 3: Find Matching Recipe
// ========================================
function findMatchingRecipe(ingredients, mealType = 'any', dietary = 'none') {
    const normalizedIngs = normalizeIngredients(ingredients);
    
    // Score each recipe based on ingredient match
    let scoredRecipes = recipeDatabase.recipes.map(recipe => {
        let score = 0;
        const recipeIngs = recipe.ingredients.map(i => i.toLowerCase());
        
        // Count matching ingredients
        normalizedIngs.forEach(ing => {
            if (recipeIngs.some(ri => ri.includes(ing) || ing.includes(ri))) {
                score += 1;
            }
        });
        
        // Bonus for exact matches
        normalizedIngs.forEach(ing => {
            if (recipeIngs.includes(ing)) {
                score += 0.5;
            }
        });
        
        return { recipe, score };
    });
    
    // Filter by meal type if specified
    if (mealType !== 'any') {
        scoredRecipes = scoredRecipes.filter(sr => {
            if (mealType === 'breakfast') return sr.recipe.time <= 20;
            if (mealType === 'lunch') return sr.recipe.time <= 40;
            if (mealType === 'dinner') return sr.recipe.time >= 20;
            if (mealType === 'snack') return sr.recipe.time <= 15;
            if (mealType === 'dessert') return sr.recipe.calories < 350;
            return true;
        });
    }
    
    // Filter by dietary if specified
    if (dietary !== 'none') {
        scoredRecipes = scoredRecipes.filter(sr => {
            const recipeIngs = sr.recipe.ingredients.map(i => i.toLowerCase());
            if (dietary === 'vegetarian') {
                return !recipeIngs.some(ing => 
                    ['chicken', 'mutton', 'fish', 'shrimp', 'prawns', 'egg'].some(n => ing.includes(n))
                );
            }
            if (dietary === 'vegan') {
                return !recipeIngs.some(ing => 
                    ['chicken', 'mutton', 'fish', 'shrimp', 'paneer', 'milk', 'cream', 'cheese', 'egg', 'butter'].some(n => ing.includes(n))
                );
            }
            return true;
        });
    }
    
    // Sort by score and get top matches
    scoredRecipes.sort((a, b) => b.score - a.score);
    
    // If no good matches, generate a generic recipe
    if (scoredRecipes.length === 0 || scoredRecipes[0].score === 0) {
        return generateGenericRecipe(normalizedIngs);
    }
    
    // Randomly choose from top 3 matches for variety
    const topMatches = scoredRecipes.slice(0, 3).filter(sr => sr.score > 0);
    if (topMatches.length > 0) {
        return topMatches[Math.floor(Math.random() * topMatches.length)].recipe;
    }
    
    return scoredRecipes[0].recipe;
}

function generateGenericRecipe(ingredients) {
    const mainIng = ingredients[0] || 'mixed';
    const titles = [
        `${mainIng.charAt(0).toUpperCase() + mainIng.slice(1)} Stir-Fry`,
        `${mainIng.charAt(0).toUpperCase() + mainIng.slice(1)} Curry`,
        `${mainIng.charAt(0).toUpperCase() + mainIng.slice(1)} Bowl`
    ];
    
    return {
        title: titles[Math.floor(Math.random() * titles.length)],
        cuisine: 'Home Style',
        instructions: [
            `Clean and prepare ${mainIng}.`,
            'Heat oil in a pan.',
            'Add spices and aromatics.',
            'Add main ingredient and cook.',
            'Add vegetables of choice.',
            'Season with salt and pepper.',
            'Cook until done.',
            'Serve hot.'
        ],
        time: 25,
        difficulty: 'Easy',
        calories: 250,
        servings: 2,
        ingredients: ingredients
    };
}

// ========================================
// Module 4: Swap Ingredient
// ========================================
function swapIngredient(ingredient) {
    const lowerIng = ingredient.toLowerCase();
    for (const [key, value] of Object.entries(recipeDatabase.swaps)) {
        if (lowerIng.includes(key)) {
            return { original: key, substitute: value };
        }
    }
    return null;
}

function generateSwaps(ingredients) {
    const swaps = [];
    ingredients.forEach(ing => {
        const swap = swapIngredient(ing);
        if (swap) {
            swaps.push(swap);
        }
    });
    return swaps;
}

function generateSubstitutes(ingredients) {
    const allSubstitutes = [];
    const needed = ['tomato', 'onion', 'garlic', 'ginger', 'salt', 'oil'];
    
    ingredients.forEach(ing => {
        if (!ingredients.some(a => a.includes(ing))) {
            needed.forEach(need => {
                if (!ingredients.some(a => a.includes(need))) {
                    if (!allSubstitutes.includes(need)) {
                        allSubstitutes.push(need);
                    }
                }
            });
        }
    });
    
    return allSubstitutes.slice(0, 5);
}

// ========================================
// Module 5: Generate Random Recipe
// ========================================
function generateRandomRecipe() {
    const recipe = recipeDatabase.surpriseRecipes[
        Math.floor(Math.random() * recipeDatabase.surpriseRecipes.length)
    ];
    
    ingredientList = normalizeIngredients(recipe.ingredients);
    renderIngredientTags();
    
    elements.mealType.value = recipe.mealType;
    elements.dietary.value = recipe.dietary;
    
    return recipe.ingredients;
}

// ========================================
// Module 6: Save Favorite
// ========================================
function saveFavorite() {
    if (!currentRecipe) return;
    
    const recipeToSave = {
        ...currentRecipe,
        savedAt: new Date().toISOString()
    };
    
    savedRecipes.push(recipeToSave);
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    
    showToast('Recipe saved!', '💾');
    renderSavedRecipes();
}

function renderSavedRecipes() {
    if (savedRecipes.length === 0) {
        elements.savedGrid.innerHTML = '';
        elements.emptySavedState.style.display = 'block';
        return;
    }
    
    elements.emptySavedState.style.display = 'none';
    elements.savedGrid.innerHTML = savedRecipes.map((recipe, index) => `
        <div class="saved-item">
            <button class="delete-btn" onclick="deleteRecipe(${index})">🗑️</button>
            <h4>${recipe.title}</h4>
            <p>${recipe.cuisine} • ${recipe.time} min</p>
            <div class="saved-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span>📊 ${recipe.difficulty}</span>
            </div>
        </div>
    `).join('');
}

function deleteRecipe(index) {
    savedRecipes.splice(index, 1);
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    renderSavedRecipes();
    showToast('Recipe deleted', '🗑️');
}

// ========================================
// Module 7: Display Recipe
// ========================================
function displayRecipe(recipe) {
    currentRecipe = recipe;
    
    // Update recipe details
    elements.recipeTitle.textContent = recipe.title;
    elements.recipeDescription.textContent = `${recipe.cuisine} dish with fresh ingredients`;
    elements.cuisineType.textContent = recipe.cuisine;
    elements.recipeMealType.textContent = recipe.mealType ? recipe.mealType.charAt(0).toUpperCase() + recipe.mealType.slice(1) : 'Any';
    elements.recipeTime.textContent = recipe.time + ' min';
    elements.recipeDifficulty.textContent = recipe.difficulty;
    elements.recipeServings.textContent = recipe.servings + ' servings';
    elements.recipeCalories.textContent = recipe.calories + ' cal';
    
    // Update ingredients list with substitution buttons
    const displayIngs = recipe.ingredients || ingredientList;
    elements.ingredientsList.innerHTML = displayIngs
        .map(ing => `
            <li class="ingredient-item">
                <span class="ingredient-text">${ing}</span>
                <button class="substitute-btn" onclick="showSubstituteOptions('${ing}', this)" title="Find substitute">
                    🔄
                </button>
            </li>
        `)
        .join('');
    
    // Update instructions list
    elements.instructionsList.innerHTML = recipe.instructions
        .map(inst => `<li>${inst}</li>`)
        .join('');
    
    // Generate swaps
    const swaps = generateSwaps(displayIngs);
    elements.swapGrid.innerHTML = swaps.length > 0 ? swaps.map(s => `
        <div class="swap-item">
            <span>${s.original}</span>
            <span class="swap-arrow">→</span>
            <span>${s.substitute}</span>
        </div>
    `).join('') : '<p style="color: var(--text-secondary)">No swaps available for these ingredients</p>';
    
    // Generate substitutes
    const substitutes = generateSubstitutes(displayIngs);
    elements.substitutesList.innerHTML = substitutes.length > 0 ? substitutes.map(s => `
        <span class="substitute-item" onclick="addSubstitute('${s}')">+ ${s}</span>
    `).join('') : '<p style="color: var(--text-secondary)">You have all main ingredients!</p>';
    
    // Show recipe output
    elements.recipeOutput.classList.add('active');
    elements.recipeOutput.scrollIntoView({ behavior: 'smooth' });
    
    // Generate recommendations
    generateRecommendations();
}

function addSubstitute(ingredient) {
    if (!ingredientList.includes(ingredient)) {
        ingredientList.push(ingredient);
        renderIngredientTags();
        showToast(`Added ${ingredient}`, '➕');
    }
}

function showSubstituteOptions(ingredient, buttonElement) {
    // Remove any existing substitute options
    const existingOptions = document.querySelector('.substitute-options');
    if (existingOptions) {
        existingOptions.remove();
    }
    
    // Get available substitutes
    const substitutes = getSubstitutesForIngredient(ingredient);
    
    if (substitutes.length === 0) {
        showToast('No substitutes available for this ingredient', '⚠️');
        return;
    }
    
    // Create options container
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'substitute-options';
    optionsContainer.innerHTML = `
        <div class="substitute-header">Replace "${ingredient}" with:</div>
        ${substitutes.map(sub => `
            <button class="substitute-option" onclick="applySubstitution('${ingredient}', '${sub}')">
                ${sub}
            </button>
        `).join('')}
        <button class="substitute-cancel" onclick="hideSubstituteOptions()">Cancel</button>
    `;
    
    // Position the options near the button
    buttonElement.parentElement.appendChild(optionsContainer);
    
    // Close when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeOptions(e) {
            if (!optionsContainer.contains(e.target) && e.target !== buttonElement) {
                optionsContainer.remove();
                document.removeEventListener('click', closeOptions);
            }
        });
    }, 10);
}

function hideSubstituteOptions() {
    const options = document.querySelector('.substitute-options');
    if (options) {
        options.remove();
    }
}

function getSubstitutesForIngredient(ingredient) {
    const lowerIng = ingredient.toLowerCase();
    const substitutes = [];
    
    // Check direct swaps
    for (const [key, value] of Object.entries(recipeDatabase.swaps)) {
        if (lowerIng.includes(key)) {
            // Parse multiple substitutes (e.g., "oil or ghee")
            const options = value.split(' or ').map(s => s.trim());
            substitutes.push(...options);
        }
    }
    
    // Add common alternatives based on ingredient type
    if (lowerIng.includes('chicken')) {
        substitutes.push('tofu', 'paneer', 'mushroom');
    } else if (lowerIng.includes('paneer')) {
        substitutes.push('tofu', 'cottage cheese', 'mushroom');
    } else if (lowerIng.includes('rice')) {
        substitutes.push('quinoa', 'cauliflower rice', 'couscous');
    } else if (lowerIng.includes('wheat flour')) {
        substitutes.push('almond flour', 'oat flour', 'corn flour');
    } else if (lowerIng.includes('milk')) {
        substitutes.push('almond milk', 'coconut milk', 'oat milk');
    } else if (lowerIng.includes('butter')) {
        substitutes.push('oil', 'ghee', 'margarine');
    } else if (lowerIng.includes('egg')) {
        substitutes.push('flax egg', 'chia egg', 'applesauce');
    }
    
    return [...new Set(substitutes)]; // Remove duplicates
}

function applySubstitution(originalIngredient, substitute) {
    if (!currentRecipe) return;
    
    // Update the recipe ingredients
    const ingredientIndex = currentRecipe.ingredients.findIndex(ing => 
        ing.toLowerCase() === originalIngredient.toLowerCase()
    );
    
    if (ingredientIndex !== -1) {
        currentRecipe.ingredients[ingredientIndex] = substitute;
        
        // Update the display
        displayRecipe(currentRecipe);
        
        showToast(`Replaced ${originalIngredient} with ${substitute}`, '🔄');
    }
    
    hideSubstituteOptions();
}

function generateRecommendations() {
    const recommendations = recipeDatabase.recipes
        .filter(r => r.title !== currentRecipe?.title)
        .slice(0, 3);
    
    elements.recommendationCards.innerHTML = recommendations.map(recipe => `
        <div class="recipe-card-item" onclick="loadRecipe('${recipe.title}')">
            <h4>${recipe.title}</h4>
            <p>${recipe.cuisine} • ${recipe.time} min</p>
            <span class="recipe-time">⏱️ ${recipe.difficulty}</span>
        </div>
    `).join('');
}

function loadRecipe(title) {
    const recipe = recipeDatabase.recipes.find(r => r.title === title);
    if (recipe) {
        displayRecipe(recipe);
    }
}

// ========================================
// Daily Recipe
// ========================================
function loadDailyRecipe() {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('dailyRecipeDate');
    let dailyRecipe = JSON.parse(localStorage.getItem('dailyRecipe'));
    
    if (!dailyRecipe || lastDate !== today) {
        dailyRecipe = recipeDatabase.recipes[Math.floor(Math.random() * recipeDatabase.recipes.length)];
        localStorage.setItem('dailyRecipe', JSON.stringify(dailyRecipe));
        localStorage.setItem('dailyRecipeDate', today);
    }
    
    elements.dailyTitle.textContent = dailyRecipe.title;
    elements.dailyDesc.textContent = `${dailyRecipe.cuisine} • ${dailyRecipe.calories} calories`;
    elements.dailyTime.textContent = `⏱️ ${dailyRecipe.time} min`;
    elements.dailyDifficulty.textContent = `📊 ${dailyRecipe.difficulty}`;
    elements.dailyCuisine.textContent = `🍛 ${dailyRecipe.cuisine}`;
    
    elements.makeDailyRecipe.onclick = () => {
        displayRecipe(dailyRecipe);
    };
}

// ========================================
// Utility Functions
// ========================================
function showLoading() {
    elements.loadingOverlay.classList.add('active');
}

function hideLoading() {
    elements.loadingOverlay.classList.remove('active');
}

function showToast(message, icon = '✅') {
    elements.toastMessage.textContent = message;
    elements.toast.querySelector('.toast-icon').textContent = icon;
    elements.toast.classList.add('active');
    
    setTimeout(() => {
        elements.toast.classList.remove('active');
    }, 3000);
}

function initDarkMode() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    
    elements.darkModeBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// ========================================
// Main Functions
// ========================================
function createRecipe() {
    if (ingredientList.length === 0) {
        showToast('Please add at least one ingredient', '⚠️');
        return;
    }
    
    showLoading();
    
    setTimeout(() => {
        const ingredients = ingredientList.join(', ');
        const recipe = findMatchingRecipe(ingredients, elements.mealType.value, elements.dietary.value);
        hideLoading();
        displayRecipe(recipe);
    }, 1500);
}

function surpriseMe() {
    const ingredients = generateRandomRecipe();
    
    showLoading();
    
    setTimeout(() => {
        const recipe = findMatchingRecipe(ingredients, elements.mealType.value, elements.dietary.value);
        hideLoading();
        displayRecipe(recipe);
    }, 1500);
}

function closeRecipe() {
    elements.recipeOutput.classList.remove('active');
}

function shareRecipe() {
    if (!currentRecipe) return;
    
    const shareText = `Check out this recipe: ${currentRecipe.title}\n\nIngredients: ${currentRecipe.ingredients.join(', ')}\n\nTime: ${currentRecipe.time} min`;
    
    if (navigator.share) {
        navigator.share({
            title: currentRecipe.title,
            text: shareText
        });
    } else {
        navigator.clipboard.writeText(shareText);
        showToast('Recipe copied to clipboard!', '📋');
    }
}

function newRecipe() {
    if (ingredientList.length > 0) {
        surpriseMe();
    } else {
        showToast('Add some ingredients first!', '⚠️');
    }
}

// ========================================
// Initialize
// ========================================
function init() {
    initDarkMode();
    inputHandler();
    
    // Event listeners
    elements.generateRecipeBtn.addEventListener('click', createRecipe);
    elements.surpriseBtn.addEventListener('click', surpriseMe);
    elements.closeRecipeBtn.addEventListener('click', closeRecipe);
    elements.saveRecipeBtn.addEventListener('click', saveFavorite);
    elements.shareRecipeBtn.addEventListener('click', shareRecipe);
    elements.newRecipeBtn.addEventListener('click', newRecipe);
    
    // Load initial data
    loadDailyRecipe();
    renderSavedRecipes();
}

document.addEventListener('DOMContentLoaded', init);