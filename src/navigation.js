searchForm.addEventListener('click', () => {
  location.hash = '#search=';
});

trendingPreviewBtn.addEventListener('click', () => {
  location.hash = '#trends'
});

backwardArrow.addEventListener('click', () => {
  location.hash = '#home'
});

window.addEventListener('DOMContentLoaded', navigator, false);
window.addEventListener('hashchange', navigator, false);

function navigator() {
  console.log({ location });

  if (location.hash.startsWith('#trends')) {
    trendsPage();
  } else if (location.hash.startsWith('#search=')) {
    searchPage();
  } else if (location.hash.startsWith('#movie=')) {
    moviePage();
  } else if (location.hash.startsWith('#category=')) {
    categoryPage();
  } else {
    homePage();
  }
}

function trendsPage() {
  console.log('TRENDS!!!');

  headerSection.classList.remove('header-container--long');
  // headerSection.style.background = '';
  backwardArrow.classList.remove('inactive')
  backwardArrow.classList.remove('header-arrow--white');
  headerTitle.classList.add('inactive');
  headerTitleCategoryView.classList.remove('inactive');
  searchForm.classList.add('inactive');

  trendingSection.classList.add('inactive');
  categoriesPreviewList.classList.add('inactive');
  genericList.classList.remove('inactive');
  movieDetails.classList.add('inactive');
}

function searchPage() {
  console.log('SEARCH!!!');

  headerSection.classList.remove('header-container--long');
  // headerSection.style.background = '';
  backwardArrow.classList.remove('inactive')
  backwardArrow.classList.remove('header-arrow--white');
  headerTitle.classList.add('inactive');
  headerTitleCategoryView.classList.remove('inactive');
  searchForm.classList.remove('inactive');

  trendingSection.classList.add('inactive');
  categoriesPreviewList.classList.add('inactive');
  genericList.classList.remove('inactive');
  movieDetails.classList.add('inactive');
}

function moviePage() {
  console.log('MOVIE!!!');
  headerSection.classList.add('header-container--long');
  // headerSection.style.background = '';
  backwardArrow.classList.remove('inactive')
  backwardArrow.classList.add('header-arrow--white');
  headerTitle.classList.add('inactive');
  headerTitleCategoryView.classList.add('inactive');
  searchForm.classList.add('inactive');

  trendingSection.classList.add('inactive');
  categoriesPreviewList.classList.add('inactive');
  genericList.classList.add('inactive');
  movieDetails.classList.remove('inactive');
}

function categoryPage() {
  // console.log('CATEGORY!!!');

  headerSection.classList.remove('header-container--long');
  headerSection.style.background = '';
  backwardArrow.classList.remove('inactive');
  backwardArrow.classList.remove('header-arrow--white');
  headerTitle.classList.add('inactive');
  headerTitleCategoryView.classList.remove('inactive');
  searchForm.classList.add('inactive');

  trendingSection.classList.add('inactive');
  categoriesPreviewList.classList.add('inactive');
  genericList.classList.remove('inactive');
  movieDetails.classList.add('inactive');
}

function homePage() {
  // console.log('HOME!!!');



  headerSection.classList.remove('header-container--long');
  headerSection.style.background = '';
  backwardArrow.classList.add('inactive');
  backwardArrow.classList.remove('header-arrow--white');
  headerTitle.classList.remove('inactive');
  headerTitleCategoryView.classList.add('inactive');
  searchForm.classList.remove('inactive');

  trendingSection.classList.remove('inactive');
  categoriesPreviewList.classList.remove('inactive');
  genericList.classList.add('inactive');
  movieDetails.classList.add('inactive');

  getTrendingMoviesPreview();
  getCategoriesPreview();
}