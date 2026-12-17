<!DOCTYPE html>
<html lang="id">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1">

    <meta name="robots"
          content="noindex, nofollow">

    <title>Masuk | Admin Portofolio</title>

    <link rel="stylesheet"
          href="{{ asset('admin.css') }}">

</head>

<body class="login">

    <main class="card">

        <p class="label">
            Portofolio / Admin
        </p>

        <h1>
            Selamat datang<span>.</span>
        </h1>

        <p>
            Masuk untuk mengelola portofolio kamu.
        </p>

        @if ($errors->any())

            <p class="error" role="alert">
                {{ $errors->first() }}
            </p>

        @endif

        @if (session('status'))

            <p role="status">
                {{ session('status') }}
            </p>

        @endif

        <form method="POST"
              action="{{ route('admin.login.store') }}">

            @csrf

            <label for="email">
                Email admin
            </label>

            <input
                id="email"
                name="email"
                type="email"
                value="{{ old('email') }}"
                autocomplete="username"
                required
            >

            <label for="password">
                Kata sandi
            </label>

            <input
                id="password"
                name="password"
                type="password"
                autocomplete="current-password"
                required
            >

            <button type="submit">
                Masuk ke dashboard →
            </button>

        </form>

    </main>

</body>

</html>