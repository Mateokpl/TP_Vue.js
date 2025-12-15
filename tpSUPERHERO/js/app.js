// Configuration de l'application principale
const appConfig = {
  data() {
    return {
      superheros: [],
      searchQuery: '',
      showPowers: false,
      loading: true
    }
  },
  computed: {
    filteredSuperheros() {
      if (!this.searchQuery) {
        return this.superheros;
      }
      const query = this.searchQuery.toLowerCase();
      return this.superheros.filter(hero =>
        hero.name.toLowerCase().includes(query)
      );
    }
  },
  methods: {
    resetSearch() {
      this.searchQuery = '';
    },
    goToDetail(heroId) {
      window.location.href = `detail.html?id=${heroId}`;
    },
    loadHeroes() {
      this.loading = true;
      axios.get('https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json')
        .then(response => {
          this.superheros = response.data;
          this.loading = false;
        })
        .catch(error => {
          console.error('Erreur lors du chargement des superhéros:', error);
          this.loading = false;
        });
    }
  },
  mounted() {
    this.loadHeroes();
  }
};
