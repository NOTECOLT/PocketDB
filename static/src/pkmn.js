new Vue({
    el: '#vue-app',
    data: {
        pkmn: null,
        isLoading: false
    },
    mounted() {
        const urlParams = new URLSearchParams(window.location.search)
        const speciesId = urlParams.get('id');

        if (speciesId == null) {
            window.location.href = '/index.html';
        }

        axios.get(`/all/${speciesId}`).then(response => {
            this.pkmn = response.data[0];
            console.log(this.pkmn);
            this.isLoading = true;
        });
    },
    methods: {
        getDisplayStage(stageInt) {
            switch(stageInt) {
                case 1:
                    return "Basic";
                case 2:
                    return "Stage 1";
                case 3:
                    return "Stage 2";
                default:
                    return "";
            }
        },
        getDisplayCardType(cardType) {
            switch (cardType) {
                case "Item":
                case "Supporter":
                case "Tool":
                case "Stadium":
                    return "Trainer - " + cardType;
                default:
                    return cardType + " Pokemon";
            }

        },
        getProgressColor(value) {
            const percentage = Math.min(Math.max(value, 0), 1);

            const hue = percentage * 120;

            return `hsl(${hue}, 100%, 45%)`;
        }
    },
    computed: {
        getBST() {
            return this.pkmn.hp + this.pkmn.attack + this.pkmn.defense + this.pkmn.sp_attack + this.pkmn.sp_defense + this.pkmn.speed;
        }
    }
});