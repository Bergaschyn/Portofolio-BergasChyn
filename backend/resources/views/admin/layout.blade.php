<!DOCTYPE html>
<html lang="id">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1">

    <meta name="robots" content="noindex,nofollow">

    <title>
        @yield('title') | Admin Portofolio
    </title>

<style>

/* =========================================
   GLOBAL STYLE
========================================= */

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    color: #21252d;
    background: #f6f6f3;
    font: 15px/1.5 "Segoe UI", Arial, sans-serif;
}

a {
    text-decoration: none;
    color: #ad4019;
    font-weight: 600;
}

button,
input,
textarea,
select {
    font: inherit;
}

a,
button,
summary {
    cursor: pointer;
}

:focus-visible {
    outline: 3px solid #ff955f;
    outline-offset: 3px;
}

h1,
h2,
p {
    margin: 0;
}

h1 {
    font-size: 24px;
    letter-spacing: -0.8px;
}

h2 {
    font-size: 19px;
    letter-spacing: -0.5px;
}

svg {
    width: 19px;
    height: 19px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex: none;
}


/* =========================================
   STRUKTUR UTAMA ADMIN
========================================= */

.shell {
    display: grid;
    grid-template-columns: 248px minmax(0, 1fr);
    min-height: 100vh;
}

.work {
    min-width: 0;
    overflow-wrap: anywhere;
}

.page {
    width: min(92%, 1180px);
    margin: 28px auto 60px;
}


/* =========================================
   SIDEBAR
========================================= */

.rail {
    position: sticky;
    top: 0;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background: #191d24;
    color: white;
    padding: 20px 14px;
}

.brand,
.rail a,
.bar,
.between,
.actions,
.identity,
.row,
.metric,
.btn,
button {
    display: flex;
    align-items: center;
    gap: 12px;
}

.brand {
    padding: 0 8px 19px;
    border-bottom: 1px solid #ffffff18;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.4px;
}

.brand b,
.metric i,
.face {
    display: grid;
    place-items: center;
    flex: none;
    border-radius: 12px;
}

.brand b {
    width: 36px;
    height: 36px;
    background: #e45c29;
    color: white;
}

#menu {
    display: none;
}

#links {
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: #414855 transparent;
    padding: 2px;
}

#links small,
.eyebrow {
    font: bold 11px/1.4 "Segoe UI", sans-serif;
    letter-spacing: 1.6px;
    text-transform: uppercase;
}

#links small {
    padding: 18px 12px 5px;
    color: #9ba4b4;
}

#links a {
    font-size: 14px;
    font-weight: 500;
    color: #d5dae2;
    padding: 10px 12px;
    border-radius: 9px;
    transition: 0.2s;
}

#links a:hover {
    background: #2b313c;
    color: white;
}

#links a[aria-current] {
    background: #fff0e6;
    color: #9a3511;
    font-weight: 700;
}


/* =========================================
   HEADER
========================================= */

.bar,
.between {
    justify-content: space-between;
    flex-wrap: wrap;
}

.bar {
    background: white;
    padding: 17px 4%;
    border-bottom: 1px solid #e6e5e0;
}

.bar form,
.row form {
    margin: 0;
}

.actions {
    flex-wrap: wrap;
    gap: 10px;
}


/* =========================================
   BUTTON
========================================= */

.btn,
button {
    display: inline-flex;
    justify-content: center;
    background: #bd4317;
    color: white;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    border: 1px solid transparent;
    border-radius: 10px;
    transition: 0.2s;
}

.btn:hover,
button:hover {
    filter: brightness(0.93);
}

.light {
    background: white;
    color: #313841;
    border-color: #dedfdf;
}


/* =========================================
   CARD
========================================= */

.card,
.notice {
    padding: 22px;
    border: 1px solid #e4e4de;
    border-radius: 16px;
    background: white;
    box-shadow: 0 2px 4px #2221;
}

.notice {
    margin-bottom: 18px;
    background: #e6f7ef;
    color: #116747;
}

.error {
    color: #a32322;
    background: #ffeded;
    padding-left: 36px;
}


/* =========================================
   BANNER PROFIL DASHBOARD
========================================= */

.hero {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    padding: 34px;
    border-radius: 20px;

    background: linear-gradient(
        110deg,
        #232831 36%,
        #523127 100%
    );

    color: white;
}

.hero:before,
.hero:after {
    content: "";
    position: absolute;
    z-index: -1;
    border-radius: 50%;
}

.hero:before {
    width: 310px;
    height: 310px;
    right: -46px;
    bottom: -223px;

    background: linear-gradient(
        130deg,
        #ff975d,
        #bf3917
    );
}

.hero:after {
    width: 640px;
    height: 640px;
    right: -195px;
    bottom: -385px;

    background: repeating-radial-gradient(
        circle,
        transparent 0 18px,
        #ffffff24 19px,
        transparent 20px
    );
}

.eyebrow {
    color: #ffb38e;
    margin-bottom: 8px;
}

.hero h2 {
    font-size: clamp(24px, 2.5vw, 36px);
    line-height: 1.14;
    letter-spacing: -1px;
    margin-bottom: 6px;
}

.hero p {
    color: #ece9e6;
}

.face {
    width: 72px;
    height: 72px;
    background: #ffffff19;
    border: 1px solid #ffffff40;
    font-size: 32px;
    object-fit: cover;
}

.identity {
    gap: 20px;
    min-width: 0;
}


/* =========================================
   STATISTIK DASHBOARD
========================================= */

.metrics {
    display: grid;
    grid-template-columns: repeat(
        4,
        minmax(0, 1fr)
    );
    gap: 16px;
    margin: 20px 0 32px;
}

.metric {
    color: #616872;
    font-size: 14px;
    font-weight: 500;
    gap: 16px;
    transition: 0.2s;
}

.metric:hover {
    border-color: #d25c31;
    transform: translateY(-3px);
    box-shadow: 0 8px 20px #0000000d;
}

.metric strong {
    display: block;
    color: #191d24;
    font-size: 30px;
    line-height: 1.2;
}

.metric i {
    width: 44px;
    height: 44px;
    background: #fff0e4;
    color: #b04013;
}

.metric:nth-child(2) i {
    background: #ebeaff;
    color: #5949a6;
}

.metric:nth-child(3) i {
    background: #dff6f0;
    color: #09705d;
}

.metric:nth-child(4) i {
    background: #e2eeff;
    color: #225d9c;
}


/* =========================================
   DAFTAR PROJECT
========================================= */

details.card {
    margin-top: 14px;
    padding: 0 22px;
}

summary {
    padding: 18px 0;
    font-weight: 650;
}

summary::marker {
    color: #c34919;
}

summary small,
.row small {
    padding: 4px 10px;
    border-radius: 20px;
    background: #f1f2f3;
    color: #535a65;
    font-weight: 500;
}

summary small {
    margin-left: 6px;
}

.project {
    display: grid;
    align-items: center;

    grid-template-columns:
        110px
        minmax(0, 1fr)
        auto
        32px;

    gap: 14px;
    border-top: 1px solid #edf0f0;
    padding: 12px 0;
}

code {
    font-size: 13px;
    color: #a43d15;
}

.badge {
    padding: 4px 10px;
    border-radius: 20px;
    background: #f0f1f4;
    color: #595f69;
    font-size: 12px;
    font-weight: 600;
}

.live {
    color: #096647;
    background: #e4f7ef;
}

.edit {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    color: #626c78;
    transition: 0.2s;
}

.edit:hover {
    background: #fff0e4;
    color: #ad4019;
}


/* =========================================
   FORM CRUD DAN EDIT PROFIL
========================================= */

.editor {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    margin-bottom: 32px;
}

.fields {
    display: grid;
    grid-template-columns: repeat(
        2,
        minmax(0, 1fr)
    );
    column-gap: 22px;
}

.editor p,
.editor small {
    color: #656d76;
    font-size: 14px;
}

.editor label {
    display: block;
    margin: 17px 0 7px;
    font-weight: 600;
    font-size: 14px;
}

.editor input:not([type=checkbox]),
.editor textarea,
.work .editor select {
    width: 100%;
    min-width: 0;
    border: 1px solid #d8dce0;
    border-radius: 10px;
    background: #fafbfb;
    padding: 11px 12px;
    color: inherit;
}

.editor input:focus,
.editor textarea:focus,
.editor select:focus {
    border-color: #e45c29;
    background: white;
}

textarea {
    resize: vertical;
}

input[type=checkbox] {
    width: 18px;
    height: 18px;
    accent-color: #bd4317;
    vertical-align: middle;
}

.avatar {
    display: block;
    width: 96px;
    height: 96px;
    object-fit: cover;
    border-radius: 14px;
}

.page > h2 {
    margin-bottom: 14px;
}


/* =========================================
   TABEL DATA CRUD
========================================= */

.row {
    flex-wrap: wrap;
    padding: 14px 0;
    border-bottom: 1px solid #e9ebec;
}

.row:last-child {
    border: 0;
}

.row div {
    flex: 1 1 180px;
}

.work .row button {
    font-size: 13px;
    border: 1px solid #dfe2e6;
    background: white;
    color: #333a46;
    padding: 8px 12px;
}

.work .row .delete {
    background: #fff1f1;
    color: #ae2828;
    border-color: #f4dcdc;
}


/* =========================================
   RESPONSIVE LAPTOP
========================================= */

@media (min-width: 961px) and (max-height: 830px) {

    #links a {
        padding-block: 7px;
    }

    #links small {
        padding-top: 12px;
    }

}

@media (max-width: 1160px) {

    .metrics {
        grid-template-columns: repeat(
            2,
            minmax(0, 1fr)
        );
    }

}


/* =========================================
   RESPONSIVE TABLET
========================================= */

@media (max-width: 960px) {

    .shell {
        display: block;
    }

    .rail {
        position: static;
        height: auto;
        padding: 12px 4%;
    }

    .brand {
        padding: 0;
        border: 0;
    }

    #menu {
        display: inline-flex;
        margin-left: auto;
        background: #343a44;
        padding: 7px 12px;
    }

    #links {
        display: none;
    }

    #links.open {
        display: flex;
        max-height: 68dvh;
    }

    .page {
        margin-top: 18px;
    }

}


/* =========================================
   RESPONSIVE MOBILE
========================================= */

@media (max-width: 640px) {

    .bar {
        gap: 10px;
        padding: 14px 4%;
    }

    h1 {
        font-size: 20px;
    }

    .bar .actions {
        gap: 6px;
    }

    .bar button,
    .btn {
        padding: 8px 10px;
        font-size: 13px;
    }

    .hero,
    .card {
        padding: 16px;
    }

    .hero:before {
        opacity: 0.3;
    }

    .identity {
        gap: 12px;
    }

    .face {
        width: 48px;
        height: 48px;
        font-size: 23px;
    }

    .metrics {
        gap: 10px;
        margin: 14px 0 24px;
    }

    .metric {
        align-items: flex-start;
        flex-direction: column;
        gap: 9px;
        padding: 14px;
    }

    .metric i {
        width: 34px;
        height: 34px;
    }

    .metric strong {
        font-size: 26px;
    }

    details.card {
        padding: 0 14px;
    }

    .project {
        grid-template-columns:
            minmax(0, 1fr) auto 32px;

        gap: 5px 8px;
    }

    .project code {
        grid-column: 1 / -1;
    }

    .fields {
        grid-template-columns: minmax(0, 1fr);
    }

    .row div {
        flex-basis: 100%;
    }

}

</style>

</head>

<body>


{{-- KONFIGURASI ICON --}}

@php

    $icons = [

        'dashboard' => 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',

        'profile' => 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2c0-6 16-6 16 0v2',

        'skills' => 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',

        'categories' => 'M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',

        'projects' => 'M2 5h8l2 3h10v12H2z M2 11h20',

        'experiences' => 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M12 11v3',

        'organizations' => 'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M2 21v-2c0-6 14-6 14 0v2 M17 5q6 3 0 7 M19 16q3 0 3 5',

        'education' => 'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7',

        'certifications' => 'M18 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M8 14l-1 8 5-3 5 3-1-8',

        'tools' => 'M3 4h18v13H3z M12 17v4 M8 21h8',

        'statistics' => 'M4 20V9 M12 20V4 M20 20v-7',

        'extras' => 'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6',

        'edit' => 'M4 16L17 3l4 4-13 13-5 1z M14 6l4 4',

    ];


    $menus = [

        'dashboard' => ['Dashboard'],

        'profile' => ['Edit profil'],

    ] + config('portfolio');


    $groups = [

        'dashboard' => 'Utama',

        'skills' => 'Karya',

        'experiences' => 'Riwayat',

        'tools' => 'Lainnya',

    ];


    $active = request()->route('section')

        ?? (

            request()->routeIs('admin.profile.*')

                ? 'profile'

                : 'dashboard'

        );

@endphp


{{-- SVG ICON --}}

<svg style="display:none" aria-hidden="true">

    @foreach($icons as $key => $path)

        <symbol
            id="ic-{{ $key }}"
            viewBox="0 0 24 24"
        >

            <path d="{{ $path }}"/>

        </symbol>

    @endforeach

</svg>


<div class="shell">

    {{-- SIDEBAR --}}

    <aside class="rail">

        <div class="brand">

            <b>P</b>

            Portofolio

            <button
                id="menu"
                type="button"
                aria-controls="links"
                aria-expanded="false"
            >

                Menu

            </button>

        </div>


        <nav id="links" aria-label="Menu admin">

            @foreach($menus as $key => $menu)

                @if(isset($groups[$key]))

                    <small>

                        {{ $groups[$key] }}

                    </small>

                @endif


                @php

                    $url = match ($key) {

                        'dashboard' =>
                            route('admin.dashboard'),

                        'profile' =>
                            route('admin.profile.edit'),

                        default =>
                            route('admin.content', $key),

                    };

                @endphp


                <a
                    href="{{ $url }}"

                    @if($active === $key)
                        aria-current="page"
                    @endif
                >

                    <svg aria-hidden="true">

                        <use href="#ic-{{ $key }}"/>

                    </svg>

                    {{ $menu[0] }}

                </a>

            @endforeach

        </nav>

    </aside>


    {{-- KONTEN UTAMA --}}

    <main class="work">

        {{-- HEADER --}}

        <header class="bar">

            <h1>

                @yield('title')

            </h1>


            <div class="actions">

                <a
                    class="btn light"
                    href="http://localhost:5173"
                    target="_blank"
                    rel="noopener"
                >

                    Lihat situs

                </a>


                <form
                    method="POST"
                    action="{{ route('admin.logout') }}"
                >

                    @csrf

                    <button
                        type="submit"
                        class="light"
                    >

                        Keluar

                    </button>

                </form>

            </div>

        </header>


        <div class="page">

            {{-- NOTIFIKASI BERHASIL --}}

            @if(session('status'))

                <p class="notice" role="status">

                    {{ session('status') }}

                </p>

            @endif


            {{-- NOTIFIKASI ERROR --}}

            @if($errors->any())

                <ul class="notice error" role="alert">

                    @foreach($errors->all() as $error)

                        <li>

                            {{ $error }}

                        </li>

                    @endforeach

                </ul>

            @endif


            {{-- ISI HALAMAN --}}

            @yield('content')

        </div>

    </main>

</div>


{{-- MOBILE MENU --}}

<script>

    const menu = document.getElementById('menu');

    const links = document.getElementById('links');


    function setMenu(open) {

        links.classList.toggle('open', open);

        menu.setAttribute(
            'aria-expanded',
            String(open)
        );

        menu.textContent = open ? 'Tutup' : 'Menu';

    }


    menu.onclick = function () {

        setMenu(
            !links.classList.contains('open')
        );

    };


    document.addEventListener('keydown', function (e) {

        if (
            e.key === 'Escape'
            && links.classList.contains('open')
        ) {

            setMenu(false);

            menu.focus();

        }

    });

</script>

</body>

</html>