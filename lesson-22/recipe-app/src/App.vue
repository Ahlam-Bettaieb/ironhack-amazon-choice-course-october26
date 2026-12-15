<script setup>
import { computed, ref } from 'vue'

const recipes = ref([
  {
    id: 1,
    title: 'Creamy lemon orzo with greens',
    category: 'Weeknight',
    description: 'A one-pan, bright and cozy dinner with tender greens, fresh lemon, and a little parmesan.',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=85',
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    rating: 4.9,
    ingredients: [
      '1 tbsp olive oil',
      '2 cloves garlic, finely chopped',
      '1 small shallot, diced',
      '1½ cups orzo',
      '3½ cups vegetable stock',
      '3 cups baby spinach',
      '1 lemon, zest and juice',
      '½ cup finely grated parmesan',
      'Sea salt and black pepper',
    ],
    instructions: [
      'Warm the olive oil in a deep skillet over medium heat. Add the shallot and cook until soft, about 3 minutes. Stir in the garlic for 30 seconds.',
      'Tip in the orzo and toast for a minute, stirring to coat. Pour in the stock, bring to a gentle simmer, and cook for 10–12 minutes, stirring often.',
      'Fold through the spinach until just wilted. Stir in lemon zest, lemon juice, and parmesan. Season to taste and serve straight from the pan.',
    ],
    comments: [
      { name: 'Sophie L.', date: 'June 12, 2025', text: 'Made this after work and everyone went back for seconds. The lemon is perfect.' },
      { name: 'Marcus T.', date: 'June 8, 2025', text: 'Added peas and a little extra parmesan. Such a keeper.' },
    ],
  },
  {
    id: 2,
    title: 'Roasted tomato & whipped ricotta toast',
    category: 'Brunch',
    description: 'Jammy slow-roasted tomatoes meet cloud-soft ricotta on crisp, olive-oil toast.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85',
    images: ['https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85'],
    prepTime: 10,
    cookTime: 35,
    servings: 2,
    rating: 4.8,
    ingredients: ['2 cups cherry tomatoes', '2 tbsp olive oil', '½ tsp flaky salt', '½ cup whole-milk ricotta', '1 tsp honey', '2 thick slices sourdough', 'Fresh basil leaves'],
    instructions: [
      'Heat the oven to 300°F (150°C). Toss the tomatoes with olive oil and salt, then roast for 30–35 minutes until soft and blistered.',
      'Whip the ricotta with honey and a pinch of salt until creamy. Toast the sourdough and brush lightly with olive oil.',
      'Spread ricotta onto each slice, spoon over the warm tomatoes, and finish with torn basil and black pepper.',
    ],
    comments: [{ name: 'Nina R.', date: 'June 10, 2025', text: 'My new favorite slow Sunday breakfast.' }],
  },
  {
    id: 3,
    title: 'Miso butter mushroom rice',
    category: 'Comfort food',
    description: 'Golden mushrooms and savory miso butter make a deeply satisfying bowl in under 30 minutes.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=85',
    images: ['https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=85'],
    prepTime: 10,
    cookTime: 18,
    servings: 3,
    rating: 4.7,
    ingredients: ['2 cups cooked rice', '10 oz mixed mushrooms, sliced', '2 tbsp unsalted butter', '1 tbsp white miso', '1 tsp soy sauce', '2 scallions, thinly sliced', 'Toasted sesame seeds'],
    instructions: [
      'Stir the softened butter and miso together in a small bowl until smooth.',
      'Sear the mushrooms in a hot skillet until deeply golden. Lower the heat, add the miso butter and soy sauce, and toss until glossy.',
      'Spoon the mushrooms over warm rice. Top with scallions and sesame seeds.',
    ],
    comments: [
      { name: 'Tess A.', date: 'June 5, 2025', text: 'The miso butter is a game changer. I used shiitakes and cremini.' },
    ],
  },
  {
    id: 4,
    title: 'Peach, basil & burrata salad',
    category: 'Fresh & light',
    description: 'Ripe peaches, silky burrata, peppery greens, and a quick honey vinaigrette.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85',
    images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85'],
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    rating: 4.9,
    ingredients: ['2 ripe peaches, sliced', '4 cups arugula', '1 ball burrata', '2 tbsp extra-virgin olive oil', '1 tsp honey', '1 tbsp lemon juice', 'Fresh basil', 'Flaky salt'],
    instructions: [
      'Whisk together the olive oil, honey, lemon juice, and a pinch of salt.',
      'Arrange arugula and peach slices on a platter. Tear the burrata over the top.',
      'Drizzle with the dressing and finish with basil leaves and flaky salt.',
    ],
    comments: [{ name: 'Eli M.', date: 'June 3, 2025', text: 'The best thing to bring to a summer lunch.' }],
  },
  {
    id: 5,
    title: 'Brown butter chocolate chunk cookies',
    category: 'Something sweet',
    description: 'Crisp edges, soft centers, pools of dark chocolate, and a little flaky salt.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=85',
    images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=85'],
    prepTime: 20,
    cookTime: 12,
    servings: 12,
    rating: 5.0,
    ingredients: ['½ cup unsalted butter', '¾ cup brown sugar', '1 egg', '1 tsp vanilla extract', '1¼ cups all-purpose flour', '½ tsp baking soda', '5 oz dark chocolate, chopped', 'Flaky salt'],
    instructions: [
      'Melt the butter in a saucepan over medium heat, swirling until golden and nutty. Let cool for 10 minutes.',
      'Whisk the butter with brown sugar, egg, and vanilla. Fold in the flour and baking soda, then stir in the chocolate. Chill for 30 minutes.',
      'Scoop onto a lined baking tray and bake at 350°F (175°C) for 10–12 minutes. Finish with flaky salt while warm.',
    ],
    comments: [{ name: 'Jo W.', date: 'May 29, 2025', text: 'The brown butter makes these wildly good. Chilling the dough is worth it.' }],
  },
  {
    id: 6,
    title: 'Crispy chickpea & herby yogurt bowls',
    category: 'Weeknight',
    description: 'Smoky, crunchy chickpeas over cool herby yogurt with cucumber and warm flatbread.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85',
    images: ['https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85'],
    prepTime: 12,
    cookTime: 25,
    servings: 4,
    rating: 4.8,
    ingredients: ['2 cans chickpeas, drained', '1 tbsp olive oil', '1 tsp smoked paprika', '1 cup Greek yogurt', '½ cucumber, grated', '2 tbsp chopped dill', '1 lemon', 'Warm flatbread'],
    instructions: [
      'Pat the chickpeas dry and toss with olive oil, smoked paprika, and salt. Roast at 425°F (220°C) for 22–25 minutes until crisp.',
      'Mix the yogurt with grated cucumber, dill, lemon zest, and a squeeze of lemon juice. Season to taste.',
      'Spoon herby yogurt into bowls, pile on the crispy chickpeas, and serve with warm flatbread.',
    ],
    comments: [{ name: 'Priya D.', date: 'May 22, 2025', text: 'Easy, filling, and the leftovers are great for lunch.' }],
  },
])

const page = ref('home')
const selectedRecipe = ref(null)
const selectedPhoto = ref('')
const searchQuery = ref('')
const activeCategory = ref('All')
const commentName = ref('')
const commentText = ref('')
const formError = ref('')
const photoPreviews = ref([])
const recipeForm = ref({
  title: '',
  category: 'Weeknight',
  description: '',
  prepTime: '',
  cookTime: '',
  servings: 2,
  ingredients: '',
  instructions: '',
})

const categories = ['All', 'Weeknight', 'Brunch', 'Comfort food', 'Fresh & light', 'Something sweet']
const featuredRecipes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return recipes.value.filter((recipe) => {
    const matchesCategory = activeCategory.value === 'All' || recipe.category === activeCategory.value
    const matchesSearch =
      !query ||
      `${recipe.title} ${recipe.description} ${recipe.category}`.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })
})

function openRecipe(recipe) {
  selectedRecipe.value = recipe
  selectedPhoto.value = recipe.images?.[0] || recipe.image
  commentName.value = ''
  commentText.value = ''
  page.value = 'recipe'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function showHome() {
  page.value = 'home'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToRecipes() {
  document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' })
}

function addComment() {
  const text = commentText.value.trim()
  if (!text || !selectedRecipe.value) return

  selectedRecipe.value.comments.unshift({
    name: commentName.value.trim() || 'Home cook',
    date: new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date()),
    text,
  })
  commentText.value = ''
}

function handlePhotoSelect(event) {
  const files = Array.from(event.target.files || []).slice(0, 5)
  photoPreviews.value = files
    .filter((file) => file.type.startsWith('image/'))
    .map((file) => URL.createObjectURL(file))
}

function submitRecipe() {
  formError.value = ''
  const ingredients = recipeForm.value.ingredients
    .split('\n')
    .map((ingredient) => ingredient.trim())
    .filter(Boolean)
  const instructions = recipeForm.value.instructions
    .split('\n')
    .map((instruction) => instruction.trim())
    .filter(Boolean)

  if (!ingredients.length || !instructions.length) {
    formError.value = 'Add at least one ingredient and one instruction.'
    return
  }
  if (!photoPreviews.value.length) {
    formError.value = 'Add at least one recipe photo.'
    return
  }

  const recipe = {
    id: Date.now(),
    title: recipeForm.value.title.trim(),
    category: recipeForm.value.category,
    description: recipeForm.value.description.trim(),
    image: photoPreviews.value[0],
    images: [...photoPreviews.value],
    prepTime: Number(recipeForm.value.prepTime),
    cookTime: Number(recipeForm.value.cookTime),
    servings: Number(recipeForm.value.servings),
    rating: 0,
    ingredients,
    instructions,
    comments: [],
  }

  recipes.value.unshift(recipe)
  recipeForm.value = {
    title: '',
    category: 'Weeknight',
    description: '',
    prepTime: '',
    cookTime: '',
    servings: 2,
    ingredients: '',
    instructions: '',
  }
  photoPreviews.value = []
  openRecipe(recipe)
}
</script>

<template>
  <div class="app-shell">
    <div class="topline">A little inspiration for whatever’s in your fridge <span>✳</span></div>
    <header class="site-header">
      <a class="brand" href="#" @click.prevent="showHome">
        <span class="brand-mark">st</span>
        <span>the sunday <b>table</b></span>
      </a>
      <nav aria-label="Main navigation">
        <button :class="{ active: page === 'home' }" @click="showHome">Discover</button>
        <button :class="{ active: page === 'submit' }" @click="page = 'submit'">Share a recipe</button>
      </nav>
      <button class="header-submit" @click="page = 'submit'"><span>+</span> Add your recipe</button>
    </header>

    <main>
      <template v-if="page === 'home'">
        <section class="hero">
          <div class="hero-copy">
            <p class="eyebrow"><span class="eyebrow-line"></span> GOOD FOOD, GATHERED</p>
            <h1>Recipes worth<br />passing <em>around.</em></h1>
            <p class="hero-intro">A home for the dishes we love, the people who make them, and the stories that come with every bite.</p>
            <button class="primary-button" @click="scrollToRecipes">Find something lovely <span>↓</span></button>
            <div class="hero-note"><span class="note-avatars">● ● ●</span> Made by home cooks, shared with love</div>
          </div>
          <div class="hero-photo">
            <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1500&q=90" alt="A bowl of fresh pasta with herbs and parmesan" />
            <div class="photo-caption"><span>THIS WEEK’S FAVORITE</span><b>Creamy lemon orzo</b><span>20 min · Weeknight comfort</span></div>
            <div class="hero-sticker">made<br />to share <span>♡</span></div>
          </div>
        </section>

        <section id="recipes" class="recipe-section">
          <div class="section-top">
            <div><p class="eyebrow">FROM OUR TABLES</p><h2>A good place <em>to start.</em></h2></div>
            <span class="recipe-count">{{ featuredRecipes.length }} recipes to love</span>
          </div>
          <div class="recipe-controls">
            <div class="category-tabs" aria-label="Filter by category">
              <button v-for="category in categories" :key="category" :class="{ active: activeCategory === category }" @click="activeCategory = category">{{ category }}</button>
            </div>
            <label class="search-field"><span>⌕</span><input v-model="searchQuery" placeholder="Find a recipe..." aria-label="Search recipes" /></label>
          </div>
          <div v-if="featuredRecipes.length" class="recipe-grid">
            <article v-for="(recipe, index) in featuredRecipes" :key="recipe.id" class="recipe-card" :class="{ 'wide-card': index === 0 }">
              <button class="recipe-image" :aria-label="`View ${recipe.title}`" @click="openRecipe(recipe)">
                <img :src="recipe.image" :alt="recipe.title" loading="lazy" />
                <span class="image-category">{{ recipe.category }}</span>
                <span class="image-arrow">↗</span>
              </button>
              <div class="recipe-card-copy">
                <div class="card-meta"><span>{{ recipe.prepTime + recipe.cookTime }} MIN</span><span>·</span><span>★ {{ recipe.rating ? recipe.rating.toFixed(1) : 'NEW' }}</span></div>
                <button class="recipe-title" @click="openRecipe(recipe)">{{ recipe.title }}</button>
                <p>{{ recipe.description }}</p>
                <button class="text-link" @click="openRecipe(recipe)">Get the recipe <span>→</span></button>
              </div>
            </article>
          </div>
          <div v-else class="no-results"><span>✳</span><h3>No recipes on this plate.</h3><p>Try another search or category.</p><button class="text-link" @click="activeCategory = 'All'; searchQuery = ''">Show all recipes →</button></div>
        </section>
        <section class="share-banner">
          <span class="banner-flower">✳</span><div><p class="eyebrow">EVERY RECIPE HAS A STORY</p><h2>What’s cooking <em>at yours?</em></h2><p>Share a family favorite, a happy accident, or your new weeknight go-to.</p></div>
          <button class="outline-button" @click="page = 'submit'">Share your recipe <span>↗</span></button>
        </section>
      </template>

      <template v-else-if="page === 'recipe' && selectedRecipe">
        <div class="breadcrumbs"><button @click="showHome">Discover</button><span>/</span><span>{{ selectedRecipe.category }}</span></div>
        <section class="recipe-detail">
          <div class="detail-heading">
            <p class="eyebrow"><span class="eyebrow-line"></span> A RECIPE FROM OUR COMMUNITY</p>
            <h1>{{ selectedRecipe.title }}</h1>
            <p class="detail-description">{{ selectedRecipe.description }}</p>
            <div class="detail-stats">
              <div><span class="stat-icon">◷</span><span><b>{{ selectedRecipe.prepTime + selectedRecipe.cookTime }} min</b><small>Total time</small></span></div>
              <div><span class="stat-icon">♧</span><span><b>{{ selectedRecipe.servings }} servings</b><small>Gather around</small></span></div>
              <div><span class="stat-icon star-icon">★</span><span><b>{{ selectedRecipe.rating ? selectedRecipe.rating.toFixed(1) : 'New' }}</b><small>Community rating</small></span></div>
            </div>
          </div>
          <div class="detail-photo-layout">
            <div class="detail-photo"><img :src="selectedPhoto || selectedRecipe.image" :alt="selectedRecipe.title" /></div>
            <div class="photo-thumbnails">
              <button v-for="(photo, index) in selectedRecipe.images" :key="photo" :class="{ active: selectedPhoto === photo }" @click="selectedPhoto = photo"><img :src="photo" :alt="`${selectedRecipe.title} photo ${index + 1}`" /></button>
              <div class="photo-note"><span>♡</span> Made with love, shared with you.</div>
            </div>
          </div>
          <div class="recipe-body">
            <aside class="ingredients-card">
              <p class="eyebrow">WHAT YOU’LL NEED</p><h2>The ingredients</h2><p class="ingredient-serves">For {{ selectedRecipe.servings }} servings</p>
              <ul><li v-for="ingredient in selectedRecipe.ingredients" :key="ingredient"><span class="ingredient-dot"></span>{{ ingredient }}</li></ul>
              <div class="ingredient-footnote">A little wiggle room is always welcome.</div>
            </aside>
            <section class="instructions">
              <p class="eyebrow">LET’S MAKE IT</p><h2>Step by step</h2>
              <ol><li v-for="(instruction, index) in selectedRecipe.instructions" :key="index"><span class="step-number">{{ String(index + 1).padStart(2, '0') }}</span><p>{{ instruction }}</p></li></ol>
              <div class="cook-note"><span>✳</span><p><b>A note from our kitchen</b><br />Taste as you go, make it your own, and don’t forget to enjoy the process.</p></div>
            </section>
          </div>
          <section class="comments-section">
            <div class="comments-heading"><div><p class="eyebrow">PULL UP A CHAIR</p><h2>Notes from the table <span>({{ selectedRecipe.comments.length }})</span></h2></div></div>
            <div class="comments-layout">
              <div class="comment-list">
                <article v-for="(comment, index) in selectedRecipe.comments" :key="`${comment.name}-${index}`" class="comment">
                  <span class="comment-avatar">{{ comment.name.charAt(0).toUpperCase() }}</span>
                  <div><div class="comment-meta"><b>{{ comment.name }}</b><time>{{ comment.date }}</time></div><p>{{ comment.text }}</p></div>
                </article>
                <p v-if="!selectedRecipe.comments.length" class="no-comments">Be the first to leave a note for this cook.</p>
              </div>
              <form class="comment-form" @submit.prevent="addComment">
                <h3>Leave a little note</h3><p>Made it? Have a tweak? We’d love to hear.</p>
                <label>Your name <input v-model="commentName" placeholder="What should we call you?" /></label>
                <label>Your note <textarea v-model="commentText" placeholder="Share how it went..." rows="4" required></textarea></label>
                <button type="submit" class="primary-button">Post your note <span>→</span></button>
              </form>
            </div>
          </section>
        </section>
      </template>

      <template v-else>
        <section class="submit-page">
          <div class="submit-intro"><p class="eyebrow"><span class="eyebrow-line"></span> YOUR TABLE, OUR TABLE</p><h1>Pass something <em>good on.</em></h1><p>Every recipe has a story. Share yours with the community.</p><div class="submit-illustration">✳<span>made<br />to share</span></div></div>
          <form class="recipe-form" @submit.prevent="submitRecipe">
            <div class="form-section-heading"><span>01</span><div><h2>The little introduction</h2><p>Give your recipe a name and a few words about it.</p></div></div>
            <label class="field-label">Recipe name <span>*</span><input v-model="recipeForm.title" maxlength="70" placeholder="e.g. Sunday morning pancakes" required /></label>
            <label class="field-label">A little about it <span>*</span><textarea v-model="recipeForm.description" maxlength="200" rows="3" placeholder="What makes this one special?" required></textarea></label>
            <div class="form-row">
              <label class="field-label">Best served as <select v-model="recipeForm.category"><option v-for="category in categories.slice(1)" :key="category" :value="category">{{ category }}</option></select></label>
              <label class="field-label">Serves <input v-model.number="recipeForm.servings" type="number" min="1" max="30" required /></label>
            </div>
            <div class="form-row">
              <label class="field-label">Prep time <div class="input-suffix"><input v-model.number="recipeForm.prepTime" type="number" min="0" max="1440" placeholder="15" required /><span>min</span></div></label>
              <label class="field-label">Cook time <div class="input-suffix"><input v-model.number="recipeForm.cookTime" type="number" min="0" max="1440" placeholder="30" required /><span>min</span></div></label>
            </div>

            <div class="form-section-heading second-heading"><span>02</span><div><h2>The good stuff</h2><p>One ingredient or instruction per line.</p></div></div>
            <label class="field-label">Ingredients <span>*</span><textarea v-model="recipeForm.ingredients" rows="7" placeholder="2 cups flour&#10;1 cup milk&#10;A pinch of salt" required></textarea></label>
            <label class="field-label">Step-by-step instructions <span>*</span><textarea v-model="recipeForm.instructions" rows="8" placeholder="Whisk the dry ingredients together...&#10;Add the milk and stir until smooth..." required></textarea></label>

            <div class="form-section-heading second-heading"><span>03</span><div><h2>Show us how it looks</h2><p>Recipes taste even better when we can see them.</p></div></div>
            <label class="photo-upload">
              <input type="file" accept="image/*" multiple required @change="handlePhotoSelect" />
              <span class="upload-icon">↑</span><b>Choose your recipe photos</b><span>JPG, PNG or WebP · Up to 5 photos</span><span class="upload-button">Browse files</span>
            </label>
            <div v-if="photoPreviews.length" class="photo-preview-list"><img v-for="(photo, index) in photoPreviews" :key="photo" :src="photo" :alt="`Recipe photo preview ${index + 1}`" /></div>
            <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
            <div class="form-submit-row"><p>By sharing, you’re inviting someone to make this recipe their own.</p><button class="primary-button" type="submit">Share with the table <span>↗</span></button></div>
          </form>
        </section>
      </template>
    </main>

    <footer class="site-footer">
      <a class="brand footer-brand" href="#" @click.prevent="showHome"><span class="brand-mark">st</span><span>the sunday <b>table</b></span></a>
      <p>Good food is better when it’s shared.</p>
      <span>© 2025 The Sunday Table · Made with a little extra love</span>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #242920;
  background: #fbfaf6;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --ink: #242920;
  --muted: #777a70;
  --line: #e8e5dc;
  --paper: #fbfaf6;
  --green: #495b47;
  --orange: #c76b47;
  --serif: 'Playfair Display', Georgia, serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-width: 320px; }
button, input, textarea, select { font: inherit; }
button { color: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible { outline: 2px solid #718268; outline-offset: 3px; }
button { cursor: pointer; }
.app-shell { overflow: hidden; }
.topline { height: 31px; display: flex; align-items: center; justify-content: center; gap: 7px; color: #eae8df; background: var(--green); font-size: 9px; letter-spacing: .06em; }
.topline span { color: #e4a77b; }
.site-header { height: 76px; padding: 0 8%; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--line); background: var(--paper); }
.brand { display: flex; align-items: center; gap: 9px; color: var(--green); font-family: var(--serif); font-size: 19px; letter-spacing: -.04em; }
.brand b { font-style: italic; font-weight: 400; }
.brand-mark { width: 31px; height: 31px; display: grid; place-items: center; border: 1px solid #aeb8a7; border-radius: 50%; font: italic 15px var(--serif); letter-spacing: -.12em; }
.site-header nav { height: 100%; display: flex; gap: 32px; }
.site-header nav button { position: relative; padding: 0; border: 0; background: transparent; color: #73766c; font-size: 11px; }
.site-header nav button.active, .site-header nav button:hover { color: var(--ink); }
.site-header nav button.active::after { position: absolute; right: 0; bottom: 0; left: 0; height: 2px; background: var(--orange); content: ''; }
.header-submit { padding: 10px 13px; border: 1px solid #dcd9ce; background: transparent; color: var(--green); font-size: 10px; }
.header-submit span { margin-right: 5px; font-size: 15px; vertical-align: -1px; }
.hero { position: relative; display: grid; grid-template-columns: 1fr 1fr; min-height: 490px; background: #f0eee6; }
.hero-copy { align-self: center; padding: 58px 9% 58px 18%; }
.eyebrow { margin: 0 0 15px; color: var(--orange); font-size: 9px; font-weight: 600; letter-spacing: .15em; }
.eyebrow-line { display: inline-block; width: 22px; height: 1px; margin-right: 7px; vertical-align: middle; background: var(--orange); }
h1, h2, h3, p { margin-top: 0; }
.hero h1, .section-top h2, .share-banner h2, .submit-intro h1 { margin: 0; font: 400 clamp(44px, 5vw, 66px)/1.08 var(--serif); letter-spacing: -.045em; }
.hero h1 em, .section-top h2 em, .share-banner h2 em, .submit-intro h1 em { color: var(--green); font-weight: 400; }
.hero-intro { max-width: 340px; margin: 17px 0 24px; color: #74766c; font: 14px/1.75 var(--serif); }
.primary-button { min-height: 44px; display: inline-flex; align-items: center; justify-content: space-between; gap: 21px; padding: 0 16px; border: 0; background: var(--green); color: white; font-size: 10px; transition: background .2s, transform .2s; }
.primary-button:hover { background: #324332; transform: translateY(-1px); }
.primary-button span { font-size: 15px; }
.hero-note { display: flex; align-items: center; gap: 10px; margin-top: 24px; color: #85867d; font-size: 9px; }
.note-avatars { color: var(--orange); letter-spacing: -5px; font-size: 16px; }
.hero-photo { position: relative; min-height: 490px; overflow: hidden; background: #dad7cb; }
.hero-photo > img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; }
.hero-photo::after { position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgba(22, 29, 22, .45)); content: ''; }
.photo-caption { position: absolute; z-index: 1; bottom: 27px; left: 27px; display: grid; gap: 5px; color: #fff; }
.photo-caption span { font-size: 8px; letter-spacing: .12em; }
.photo-caption b { font: 21px var(--serif); }
.hero-sticker { position: absolute; z-index: 2; top: 31px; right: 10%; width: 88px; height: 88px; display: grid; place-content: center; border-radius: 50%; background: #e6b684; color: #fffdf8; text-align: center; transform: rotate(9deg); font: italic 17px/1.1 var(--serif); }
.hero-sticker span { margin-top: 2px; font: 13px 'DM Sans', sans-serif; }
.recipe-section { padding: 74px 8% 87px; }
.section-top { display: flex; align-items: end; justify-content: space-between; }
.section-top .eyebrow { margin-bottom: 10px; }
.section-top h2, .share-banner h2 { font-size: 38px; }
.recipe-count { padding-bottom: 5px; color: #85867d; font-size: 10px; }
.recipe-controls { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin: 29px 0 24px; padding: 12px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.category-tabs { display: flex; flex-wrap: wrap; gap: 7px; }
.category-tabs button { padding: 8px 11px; border: 1px solid transparent; background: transparent; color: #777a70; font-size: 9px; }
.category-tabs button.active { border-color: #d9ded3; background: #eff1eb; color: var(--green); }
.search-field { display: flex; align-items: center; gap: 7px; padding-bottom: 5px; border-bottom: 1px solid #c9c8bd; color: #85867d; }
.search-field span { font-size: 20px; }
.search-field input { width: 140px; border: 0; outline: 0; background: transparent; font-size: 10px; }
.recipe-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 34px 22px; }
.recipe-card { min-width: 0; }
.recipe-image { position: relative; display: block; width: 100%; aspect-ratio: 1.18; padding: 0; overflow: hidden; border: 0; background: #eeece4; text-align: left; }
.recipe-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.recipe-card:hover .recipe-image img { transform: scale(1.035); }
.image-category { position: absolute; top: 12px; left: 12px; padding: 6px 9px; background: rgba(251,250,246,.94); color: var(--green); font-size: 8px; }
.image-arrow { position: absolute; right: 11px; bottom: 11px; width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: #fbfaf6; color: var(--green); }
.recipe-card-copy { padding-top: 14px; }
.card-meta { display: flex; gap: 7px; color: #87897f; font-size: 8px; letter-spacing: .07em; }
.card-meta span:last-child { color: #9c764c; }
.recipe-title { display: block; width: 100%; margin: 8px 0 7px; padding: 0; border: 0; background: none; text-align: left; font: 20px/1.25 var(--serif); }
.recipe-title:hover { color: var(--green); }
.recipe-card-copy > p { min-height: 38px; margin: 0 0 10px; color: #7d7e75; font-size: 10px; line-height: 1.6; }
.text-link { padding: 0; border: 0; background: none; color: var(--green); font-size: 9px; }
.text-link span { margin-left: 5px; font-size: 14px; }
.no-results { padding: 70px 20px; text-align: center; }
.no-results > span { color: var(--orange); font-size: 27px; }
.no-results h3 { margin: 8px 0; font: 24px var(--serif); }
.no-results p { color: var(--muted); font-size: 11px; }
.share-banner { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 43px 12%; background: #e8ebe2; }
.share-banner .eyebrow { margin-bottom: 8px; }
.share-banner h2 { font-size: 33px; }
.share-banner > div > p:last-child { margin: 8px 0 0; color: #777a70; font-size: 10px; }
.outline-button { min-height: 42px; display: flex; align-items: center; gap: 22px; padding: 0 13px; border: 1px solid #aab4a2; background: transparent; color: var(--green); white-space: nowrap; font-size: 10px; }
.outline-button span { font-size: 14px; }
.banner-flower { position: absolute; top: 11px; right: 8%; color: #c9d0c0; font-size: 31px; }
.breadcrumbs { display: flex; gap: 9px; padding: 20px 9%; color: #8d8e85; font-size: 9px; }
.breadcrumbs button { padding: 0; border: 0; background: transparent; color: var(--green); font-size: inherit; }
.recipe-detail { padding: 0 9% 70px; }
.detail-heading { max-width: 760px; padding: 19px 0 29px; }
.detail-heading .eyebrow { margin-bottom: 12px; }
.detail-heading h1 { max-width: 680px; margin: 0 0 12px; font: 46px/1.13 var(--serif); letter-spacing: -.04em; }
.detail-description { max-width: 600px; margin-bottom: 20px; color: #75776e; font: 15px/1.65 var(--serif); }
.detail-stats { display: flex; gap: 28px; }
.detail-stats > div { display: flex; align-items: center; gap: 9px; }
.stat-icon { color: var(--green); font-size: 20px; }
.star-icon { color: #b3874f; }
.detail-stats b, .detail-stats small { display: block; }
.detail-stats b { font-size: 10px; font-weight: 500; }
.detail-stats small { margin-top: 3px; color: #898a81; font-size: 8px; }
.detail-photo-layout { display: grid; grid-template-columns: 1fr 115px; gap: 13px; max-height: 490px; }
.detail-photo { min-height: 380px; overflow: hidden; background: #eeece4; }
.detail-photo img { width: 100%; height: 100%; object-fit: cover; }
.photo-thumbnails { display: flex; flex-direction: column; gap: 9px; }
.photo-thumbnails button { width: 100%; height: 85px; padding: 0; overflow: hidden; border: 1px solid transparent; background: #eeece4; }
.photo-thumbnails button.active { border-color: var(--green); }
.photo-thumbnails img { width: 100%; height: 100%; object-fit: cover; }
.photo-note { display: flex; gap: 5px; margin-top: auto; color: #818379; font: 11px/1.5 var(--serif); }
.photo-note span { color: var(--orange); }
.recipe-body { display: grid; grid-template-columns: .8fr 1.2fr; gap: 8%; padding: 65px 4% 68px; }
.ingredients-card { align-self: start; padding: 24px; background: #f0eee7; }
.ingredients-card .eyebrow { margin-bottom: 9px; }
.ingredients-card h2, .instructions h2, .comments-heading h2 { margin: 0; font: 29px var(--serif); letter-spacing: -.025em; }
.ingredient-serves { margin: 8px 0 19px; color: #888980; font-size: 9px; }
.ingredients-card ul { margin: 0; padding: 0; list-style: none; }
.ingredients-card li { display: flex; align-items: baseline; gap: 9px; padding: 10px 0; border-bottom: 1px solid #dfddd4; color: #5e6057; font: 12px/1.45 var(--serif); }
.ingredient-dot { flex: 0 0 5px; width: 5px; height: 5px; border-radius: 50%; background: var(--orange); }
.ingredient-footnote { margin-top: 16px; color: #898a81; font: italic 11px var(--serif); }
.instructions { padding-top: 4px; }
.instructions .eyebrow { margin-bottom: 9px; }
.instructions ol { margin: 25px 0; padding: 0; list-style: none; }
.instructions li { display: grid; grid-template-columns: 37px 1fr; gap: 13px; margin-bottom: 22px; }
.step-number { color: var(--orange); font: 16px var(--serif); }
.instructions li p { margin: 0; color: #5e6057; font: 14px/1.8 var(--serif); }
.cook-note { display: flex; gap: 12px; padding: 15px; background: #e8ebe2; }
.cook-note > span { color: var(--orange); font-size: 17px; }
.cook-note p { margin: 0; color: #71746a; font: 11px/1.65 var(--serif); }
.cook-note b { color: var(--green); }
.comments-section { padding: 36px 0 0; border-top: 1px solid var(--line); }
.comments-heading { margin-bottom: 23px; }
.comments-heading .eyebrow { margin-bottom: 8px; }
.comments-heading h2 { font-size: 27px; }
.comments-heading h2 span { color: #909188; font: 12px 'DM Sans', sans-serif; }
.comments-layout { display: grid; grid-template-columns: 1.2fr .8fr; gap: 8%; }
.comment { display: grid; grid-template-columns: 34px 1fr; gap: 12px; margin: 0 0 22px; }
.comment-avatar { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: #e9ebe3; color: var(--green); font: 13px var(--serif); }
.comment-meta { display: flex; gap: 11px; align-items: baseline; }
.comment-meta b { font-size: 10px; font-weight: 600; }
.comment-meta time { color: #92938b; font-size: 8px; }
.comment > div > p { margin: 7px 0 0; color: #6d6f65; font: 12px/1.6 var(--serif); }
.no-comments { color: var(--muted); font: 13px var(--serif); }
.comment-form { padding: 20px; background: #f0eee7; }
.comment-form h3 { margin: 0 0 5px; font: 19px var(--serif); }
.comment-form > p { margin-bottom: 15px; color: #85867d; font-size: 9px; }
.comment-form label { display: block; margin: 12px 0; color: #686a61; font-size: 9px; }
.comment-form input, .comment-form textarea { display: block; width: 100%; margin-top: 6px; padding: 10px; border: 1px solid #dfddd5; border-radius: 0; background: var(--paper); font-size: 10px; resize: vertical; }
.comment-form .primary-button { width: 100%; margin-top: 3px; }
.submit-page { display: grid; grid-template-columns: .8fr 1.2fr; gap: 8%; padding: 66px 11% 85px; }
.submit-intro { position: sticky; top: 36px; align-self: start; padding: 13px 15px 0 0; }
.submit-intro .eyebrow { margin-bottom: 13px; }
.submit-intro h1 { font-size: 49px; }
.submit-intro > p:not(.eyebrow) { margin-top: 15px; color: #777a70; font: 14px/1.7 var(--serif); }
.submit-illustration { position: relative; width: 164px; height: 164px; display: grid; place-items: center; margin: 48px 0 0 11px; border-radius: 50%; background: #e8ebe2; color: #bdc7b6; font-size: 81px; }
.submit-illustration span { position: absolute; right: -34px; bottom: 4px; color: var(--orange); font: italic 15px/1.15 var(--serif); transform: rotate(-9deg); }
.recipe-form { padding: 28px; border: 1px solid var(--line); background: #fffefa; }
.form-section-heading { display: flex; align-items: start; gap: 12px; margin-bottom: 21px; }
.form-section-heading > span { color: var(--orange); font: 16px var(--serif); }
.form-section-heading h2 { margin: 0 0 4px; font: 21px var(--serif); }
.form-section-heading p { margin: 0; color: #898a81; font-size: 9px; }
.second-heading { margin-top: 33px; padding-top: 25px; border-top: 1px solid var(--line); }
.field-label { display: block; margin: 14px 0; color: #5e6057; font-size: 9px; }
.field-label > span { color: var(--orange); }
.field-label input, .field-label textarea, .field-label select { display: block; width: 100%; min-height: 41px; margin-top: 7px; padding: 10px; border: 1px solid #e1dfd7; border-radius: 0; background: #fffefa; color: var(--ink); font-size: 10px; }
.field-label textarea { resize: vertical; line-height: 1.65; }
.field-label select { appearance: auto; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.input-suffix { display: flex; align-items: center; margin-top: 7px; border: 1px solid #e1dfd7; }
.input-suffix input { flex: 1; min-width: 0; min-height: 40px; margin: 0; border: 0; }
.input-suffix > span { padding-right: 10px; color: #888980; font-size: 9px; }
.photo-upload { position: relative; min-height: 170px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; border: 1px dashed #c9cbbf; background: #f6f5ef; cursor: pointer; }
.photo-upload input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.upload-icon { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: #e5e9df; color: var(--green); font-size: 18px; }
.photo-upload b { font: 15px var(--serif); }
.photo-upload > span:nth-of-type(2) { color: #8b8d83; font-size: 8px; }
.upload-button { padding: 7px 12px; border: 1px solid #cdd1c6; color: var(--green); font-size: 8px; }
.photo-preview-list { display: flex; gap: 8px; margin-top: 10px; }
.photo-preview-list img { width: 66px; height: 66px; object-fit: cover; }
.form-error { margin: 12px 0 0; color: #a64e3d; font-size: 10px; }
.form-submit-row { display: flex; align-items: center; justify-content: space-between; gap: 13px; margin-top: 23px; }
.form-submit-row p { max-width: 210px; margin: 0; color: #85867d; font: italic 10px/1.5 var(--serif); }
.site-footer { min-height: 120px; display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 22px 8%; border-top: 1px solid var(--line); }
.footer-brand { font-size: 15px; }
.footer-brand .brand-mark { width: 27px; height: 27px; font-size: 13px; }
.site-footer > p { margin: 0; color: #777a70; font: 13px var(--serif); }
.site-footer > span { color: #92938b; font-size: 8px; }

@media (max-width: 800px) {
  .site-header { padding: 0 5%; }
  .hero-copy { padding-left: 10%; }
  .recipe-section { padding-left: 5%; padding-right: 5%; }
  .recipe-grid { gap: 27px 15px; }
  .recipe-body { gap: 5%; padding-right: 0; padding-left: 0; }
  .recipe-detail { padding-right: 6%; padding-left: 6%; }
  .submit-page { padding-right: 6%; padding-left: 6%; gap: 5%; }
}
@media (max-width: 620px) {
  .topline { height: 29px; font-size: 8px; }
  .site-header { height: 66px; padding: 0 5%; }
  .brand { gap: 6px; font-size: 16px; }
  .brand-mark { width: 27px; height: 27px; font-size: 13px; }
  .site-header nav { gap: 15px; }
  .site-header nav button { font-size: 9px; }
  .header-submit { padding: 8px; font-size: 0; }
  .header-submit span { margin: 0; font-size: 18px; }
  .hero { display: flex; flex-direction: column; }
  .hero-copy { padding: 43px 7% 31px; }
  .hero h1 { font-size: 51px; }
  .hero-intro { max-width: 300px; margin: 12px 0 18px; font-size: 13px; }
  .hero-note { margin-top: 17px; }
  .hero-photo { min-height: 285px; }
  .hero-sticker { top: 17px; right: 7%; width: 70px; height: 70px; font-size: 14px; }
  .photo-caption { bottom: 17px; left: 18px; }
  .recipe-section { padding: 49px 5% 55px; }
  .section-top { display: block; }
  .section-top h2 { font-size: 32px; }
  .recipe-count { display: block; margin-top: 8px; }
  .recipe-controls { display: block; margin: 20px 0; }
  .category-tabs { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 9px; }
  .category-tabs button { flex: 0 0 auto; padding: 7px 9px; }
  .search-field { width: 100%; margin: 5px 0 0; }
  .search-field input { flex: 1; width: auto; padding: 5px 0; }
  .recipe-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 23px 12px; }
  .recipe-image { aspect-ratio: .95; }
  .recipe-card-copy { padding-top: 10px; }
  .recipe-title { font-size: 16px; }
  .recipe-card-copy > p { min-height: 50px; font-size: 9px; }
  .share-banner { display: block; padding: 33px 7%; }
  .share-banner h2 { font-size: 29px; }
  .share-banner > div > p:last-child { max-width: 280px; line-height: 1.5; }
  .outline-button { margin-top: 17px; }
  .breadcrumbs { padding: 16px 5%; }
  .recipe-detail { padding: 0 5% 50px; }
  .detail-heading { padding-top: 14px; }
  .detail-heading h1 { font-size: 37px; }
  .detail-description { font-size: 13px; }
  .detail-stats { gap: 15px; }
  .detail-stats > div { gap: 6px; }
  .detail-stats b { font-size: 9px; }
  .detail-photo-layout { display: block; max-height: none; }
  .detail-photo { height: 83vw; min-height: 0; max-height: 410px; }
  .photo-thumbnails { flex-direction: row; margin-top: 8px; }
  .photo-thumbnails button { width: 60px; height: 56px; }
  .photo-note { align-self: center; margin: auto 0 auto auto; font-size: 9px; }
  .recipe-body { grid-template-columns: 1fr; gap: 32px; padding: 37px 0 42px; }
  .ingredients-card { padding: 20px; }
  .ingredients-card h2, .instructions h2 { font-size: 26px; }
  .instructions li p { font-size: 13px; }
  .comments-layout { grid-template-columns: 1fr; gap: 18px; }
  .comments-heading h2 { font-size: 23px; }
  .submit-page { display: block; padding: 42px 5% 55px; }
  .submit-intro { position: relative; top: auto; padding: 0 0 22px; }
  .submit-intro h1 { font-size: 40px; }
  .submit-intro > p:not(.eyebrow) { max-width: 320px; margin-top: 9px; font-size: 12px; }
  .submit-illustration { display: none; }
  .recipe-form { padding: 19px 15px; }
  .form-section-heading h2 { font-size: 19px; }
  .form-row { gap: 9px; }
  .form-submit-row { display: block; }
  .form-submit-row p { margin-bottom: 12px; }
  .form-submit-row .primary-button { width: 100%; }
  .site-footer { flex-wrap: wrap; padding: 22px 5%; }
  .site-footer > p { order: 3; width: 100%; font-size: 11px; }
  .site-footer > span { max-width: 135px; text-align: right; line-height: 1.5; }
}
</style>
