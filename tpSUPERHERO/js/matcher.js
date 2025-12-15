// Configuration du SuperPower Matcher
const matcherConfig = {
  data() {
    return {
      superheros: [],
      matchedHeroes: [],
      loading: false,
      searchPerformed: false,
      powerStats: ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat'],
      selectedPowers: {
        intelligence: 50,
        strength: 50,
        speed: 50,
        durability: 50,
        power: 50,
        combat: 50
      }
    }
  },
  methods: {
    searchHeroes() {
      this.loading = true;
      this.searchPerformed = true;

      // Simulation d'un délai pour voir le spinner
      setTimeout(() => {
        this.matchedHeroes = this.superheros.filter(hero => {
          if (!hero.powerstats) return false;

          for (let stat in this.selectedPowers) {
            const heroStat = hero.powerstats[stat] || 0;
            const minValue = this.selectedPowers[stat];

            if (heroStat < minValue) {
              return false;
            }
          }
          return true;
        });
        this.loading = false;
      }, 500);
    },
    goToDetail(heroId) {
      window.location.href = `detail.html?id=${heroId}`;
    },
    resetFilters() {
      this.selectedPowers = {
        intelligence: 50,
        strength: 50,
        speed: 50,
        durability: 50,
        power: 50,
        combat: 50
      };
      this.matchedHeroes = [];
      this.searchPerformed = false;
    },
    loadAllHeroes() {
      axios.get('https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json')
        .then(response => {
          this.superheros = response.data;
        })
        .catch(error => {
          console.error('Erreur:', error);
        });
    }
  },
  mounted() {
    this.loadAllHeroes();
  }
};
