<a href="/" class="legitiawards-button">
    <img src="/assets/svg/legitiawards-icon.svg" alt="Legitiawards Logo" />
</a>

<style>
    .legitiawards-button {
        view-transition-name: legitiawards-button;

        & img {
            width: auto;
            height: 40px;
        }
    }

    :root::view-transition-old(legitiawards-button) {
        animation: 0.5s ease both slideLeft;
    }

    :root::view-transition-new(legitiawards-button) {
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