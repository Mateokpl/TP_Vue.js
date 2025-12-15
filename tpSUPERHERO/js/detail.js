// Configuration de la page de détail
const detailConfig = {
  data() {
    return {
      hero: null,
      loading: true,
      error: null
    }
  },
  methods: {
    loadHeroDetail() {
      const urlParams = new URLSearchParams(window.location.search);
      const heroId = urlParams.get('id');

      if (heroId) {
        axios.get(`https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/id/${heroId}.json`)
          .then(response => {
            this.hero = response.data;
            this.loading = false;
          })
          .catch(error => {
            console.error('Erreur:', error);
            this.error = "Superhéros non trouvé";
            this.loading = false;
          });
      } else {
        this.error = "ID du superhéros manquant";
        this.loading = false;
      }
    },
    goBack() {
      window.history.back();
    }
  },
  mounted() {
    this.loadHeroDetail();
  }
};
