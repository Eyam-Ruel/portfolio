<!DOCTYPE html>
<html lang="fr" data-theme="light">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#DDFFEC" media="(prefers-color-scheme: light)">
        <meta name="theme-color" content="#021F02" media="(prefers-color-scheme: dark)">
        {{-- Le paramètre de version force les navigateurs à oublier un favicon mis en cache pour la même adresse (ex. localhost:8000). --}}
        <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">

        {{--
            Balises SEO rendues par le serveur : les robots qui n'exécutent pas le JavaScript
            (aperçus LinkedIn, Slack…) les lisent même quand le rendu SSR est désactivé.
        --}}
        @isset($meta)
            <meta name="description" content="{{ $meta['description'] }}">
            <link rel="canonical" href="{{ url()->current() }}">
            <meta property="og:type" content="website">
            <meta property="og:locale" content="fr_FR">
            <meta property="og:url" content="{{ url()->current() }}">
            <meta property="og:title" content="{{ $meta['title'] }}">
            <meta property="og:description" content="{{ $meta['description'] }}">
        @else
            <meta name="robots" content="noindex, nofollow">
        @endisset

        {{-- Applique le thème avant le premier rendu pour éviter un flash de la mauvaise palette. --}}
        <script>
            document.documentElement.classList.add('js');
            try {
                const stored = localStorage.getItem('theme');
                const dark = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
                document.documentElement.dataset.theme = dark ? 'dark' : 'light';
            } catch {
                document.documentElement.dataset.theme = 'light';
            }
        </script>

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        <x-inertia::head>
            <title>{{ $meta['title'] ?? config('app.name') }}</title>
        </x-inertia::head>
    </head>
    <body>
        <x-inertia::app />
        <noscript>
            <p style="padding: 2rem; font-family: system-ui">
                Ce portfolio nécessite JavaScript pour s'afficher. Contact : <a href="/mentions-legales">mentions légales</a>.
            </p>
        </noscript>
    </body>
</html>
