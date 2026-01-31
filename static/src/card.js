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
            console.log(this.card.img_url);
            this.isLoading = true;
        });
    },
    methods: {
    },
    computed: {
    }
});