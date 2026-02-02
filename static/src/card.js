new Vue({
    el: '#vue-app',
    data: {
        card: null,
        isLoading: false
    },
    mounted() {
        const urlParams = new URLSearchParams(window.location.search)
        const setId = urlParams.get('set_id');
        const setNumber = urlParams.get('set_number');

        if (setId == null || setNumber == null) {
            window.location.href = '/index.html';
        }

        axios.get(`/cards/${setId}/${setNumber}`).then(response => {
            this.card = response.data[0];
            console.log(this.card);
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

        }
    },
    computed: {
    }
});