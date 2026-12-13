'use strict';
const WHATSAPP_NUMBER = '2349019569561';
const PRODUCTS_URL = './products.json';
let products = [];
let activeCategory = null;
let searchTerm = '';
const $ = (selector) => document.querySelector(selector);
const productGrid = $('#productGrid');

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function safeText(value) { return String(value ?? ''); }
function setActiveCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.filter-tab').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === category);
  });
  const categoryLabel = category === 'all' ? 'Browse products' : category;
  $('#catalogueTitle').textContent = categoryLabel;
  $('#catalogueIntro').textContent = category === 'all'
    ? 'Search the reference directory by product name, brand or active ingredient.'
    : `Reference entries listed under ${category}. Select a product to enquire about it.`;
  renderProducts();
}
function makeProductCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card';
  const category = document.createElement('div');
  category.className = 'product-category';
  category.textContent = safeText(product.category);
  const title = document.createElement('h3');
  title.textContent = safeText(product.name);
  const generic = document.createElement('p');
  generic.className = 'product-generic';
  generic.textContent = safeText(product.generic);
  const bottom = document.createElement('div');
  bottom.className = 'product-bottom';
  const label = document.createElement('span');
  label.className = 'reference-label';
  label.textContent = 'Reference listing';
  const link = document.createElement('a');
  link.className = 'enquire-link';
  link.target = '_blank';
  link.rel = 'noopener';
  link.href = whatsappUrl(`Hello MediLink, I would like to enquire about: ${product.name}. Generic/ingredient: ${product.generic}. Please help me confirm current availability, price and the appropriate next step.`);
  link.textContent = 'Enquire ↗';
  bottom.append(label, link);
  article.append(category, title, generic, bottom);
  return article;
}
function renderProducts() {
  const sort = $('#sortSelect').value;
  const normalized = searchTerm.toLowerCase();
  if (activeCategory === null && !normalized) {
    productGrid.replaceChildren();
    $('#resultCount').textContent = `${products.length} reference entries across 9 categories`;
    $('#emptyState').classList.remove('hidden');
    $('#emptyState').querySelector('h3').textContent = 'Choose a category to explore';
    $('#emptyState').querySelector('p').textContent = 'Select one of the categories above, or use the search bar to find a specific product.';
    $('#emptyWhatsApp').classList.add('hidden');
    $('#catalogueTitle').textContent = 'Browse products by category';
    return;
  }
  $('#emptyState').querySelector('h3').textContent = 'No matching products found';
  $('#emptyState').querySelector('p').textContent = 'Try another spelling or search using the active ingredient.';
  $('#emptyWhatsApp').classList.remove('hidden');
  let filtered = products.filter((product) => {
    const categoryMatch = activeCategory === 'all' || activeCategory === null || product.category === activeCategory;
    const searchable = [product.name, product.generic, product.category, ...(product.tags || [])].join(' ').toLowerCase();
    return categoryMatch && (!normalized || searchable.includes(normalized));
  });
  if (sort === 'category') filtered.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  else filtered.sort((a, b) => a.name.localeCompare(b.name));
  productGrid.replaceChildren(...filtered.map(makeProductCard));
  $('#resultCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'entry' : 'reference entries'}`;
  $('#emptyState').classList.toggle('hidden', filtered.length > 0);
  $('#emptyWhatsApp').href = whatsappUrl(`Hello MediLink, I could not find this product in the directory: ${searchTerm}. Can you advise on the next step?`);
  if (searchTerm) $('#catalogueTitle').textContent = `Search results for “${searchTerm}”`;
  else if (activeCategory !== 'all') $('#catalogueTitle').textContent = activeCategory;
  else $('#catalogueTitle').textContent = 'Browse products';
}
function search(value) {
  searchTerm = value.trim();
  if (searchTerm) activeCategory = 'all';
  document.querySelectorAll('.filter-tab').forEach((button) => button.classList.toggle('active', button.dataset.filter === activeCategory));
  renderProducts();
  $('#catalogue').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2500);
}
async function loadProducts() {
  try {
    const response = await fetch(PRODUCTS_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Catalogue request failed: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Catalogue data must be an array');
    products = data;
    renderProducts();
  } catch (error) {
    console.error(error);
    $('#resultCount').textContent = 'Catalogue unavailable';
    productGrid.innerHTML = '<div class="empty-state"><h3>Catalogue could not be loaded</h3><p>Please refresh the page or contact MediLink for assistance.</p></div>';
  }
}

$('#searchForm').addEventListener('submit', (event) => { event.preventDefault(); search($('#searchInput').value); });
$('#searchInput').addEventListener('input', () => {
  searchTerm = $('#searchInput').value.trim();
  if (searchTerm) activeCategory = 'all';
  document.querySelectorAll('.filter-tab').forEach((button) => button.classList.toggle('active', button.dataset.filter === activeCategory));
  renderProducts();
});
$('#sortSelect').addEventListener('change', renderProducts);
document.querySelectorAll('.filter-tab').forEach((button) => button.addEventListener('click', () => {
  $('#searchInput').value = '';
  searchTerm = '';
  setActiveCategory(button.dataset.filter);
}));
document.querySelectorAll('.category-card').forEach((button) => button.addEventListener('click', () => {
  $('#searchInput').value = '';
  searchTerm = '';
  setActiveCategory(button.dataset.category);
  $('#catalogue').scrollIntoView({ behavior: 'smooth' });
}));
document.querySelectorAll('.search-hints button').forEach((button) => button.addEventListener('click', () => {
  $('#searchInput').value = button.dataset.query;
  search(button.dataset.query);
}));
$('#browseAll').addEventListener('click', () => {
  $('#searchInput').value = '';
  searchTerm = '';
  setActiveCategory('all');
  $('#catalogue').scrollIntoView({ behavior: 'smooth' });
});
$('#year').textContent = new Date().getFullYear();
loadProducts();
