<a href="https://legiti.dev/" class="legitidevs-button">
    <img src="https://legiti.dev/img/legitimoose-api-mark.webp" alt="LegitiDevs Logo" />
</a>

<style>
    .legitidevs-button {
        view-transition-name: legitidevs-button;

        & img {
            width: auto;
            height: 40px;
        }
    }

    :root::view-transition-old(legitidevs-button) {
        animation: 0.5s ease both slideLeft;
    }

    :root::view-transition-new(legitidevs-button) {
        animation: 0.5s ease both slideLeft reverse;
    }

    @keyframes slideLeft {
        0% {
            translate: 0px 0px;
        }
        80% {
            translate: -200% 0px;
        }
        100% {
            translate: -200% 0px;
        }
    }
</style>