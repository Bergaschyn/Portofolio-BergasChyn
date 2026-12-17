@extends('admin.layout')

@section('title', 'Edit profil')

@section('content')

<form
    class="editor"
    method="POST"
    action="{{ route('admin.profile.update') }}"
    enctype="multipart/form-data"
>

    @csrf

    @method('PUT')


    <!-- FOTO PROFIL -->

    <section class="card">

        <h2>
            Foto portofolio
        </h2>

        <p>
            JPG, PNG, atau WebP hingga 2 MB per foto.
            Kosongkan untuk mempertahankan foto lama.
        </p>

        <div class="fields">

            @foreach([
                'photo' => 'Foto utama',
                'about_photo' => 'Foto Tentang Saya'
            ] as $key => $label)

                <div>

                    <label for="{{ $key }}">
                        {{ $label }}
                    </label>

                    @if($profile->$key)

                        <img
                            class="avatar"
                            src="{{ asset('storage/'.$profile->$key) }}"
                            alt="{{ $label }}"
                        >

                        <label>

                            <input
                                type="checkbox"
                                name="remove_{{ $key }}"
                                value="1"
                            >

                            Hapus saat disimpan

                        </label>

                    @endif

                    <input
                        id="{{ $key }}"
                        type="file"
                        name="{{ $key }}"
                        accept="image/jpeg,image/png,image/webp"
                    >

                </div>

            @endforeach

        </div>

    </section>


    <!-- IDENTITAS DAN KONTAK -->

    <section class="card">

        <h2>
            Identitas dan kontak
        </h2>

        <div class="fields">

            @foreach([

                'name' => [
                    'Nama lengkap',
                    'text'
                ],

                'role' => [
                    'Profesi',
                    'text'
                ],

                'location' => [
                    'Lokasi',
                    'text'
                ],

                'availability' => [
                    'Status ketersediaan',
                    'text'
                ],

                'email' => [
                    'Email publik',
                    'email'
                ],

                'phone' => [
                    'Telepon',
                    'tel'
                ],

                'whatsapp' => [
                    'WhatsApp (contoh 6281234567890)',
                    'tel'
                ],

                'github' => [
                    'GitHub',
                    'url'
                ],

                'linkedin' => [
                    'LinkedIn',
                    'url'
                ],

                'instagram' => [
                    'Instagram',
                    'url'
                ],

            ] as $key => [$label, $type])

                <div>

                    <label for="{{ $key }}">

                        {{ $label }}

                    </label>

                    <input
                        id="{{ $key }}"
                        name="{{ $key }}"
                        type="{{ $type }}"
                        value="{{ old($key, $profile->$key) }}"

                        @required(
                            in_array($key, ['name', 'role'])
                        )
                    >

                </div>

            @endforeach

        </div>

    </section>


    <!-- DESKRIPSI DAN BIOGRAFI -->

    <section class="card">

        <h2>
            Perkenalan
        </h2>

        @foreach([

            'description' => 'Deskripsi singkat',

            'about' => 'Tentang saya',

            'quote' => 'Kutipan'

        ] as $key => $label)

            <label for="{{ $key }}">

                {{ $label }}

            </label>

            <textarea
                id="{{ $key }}"
                name="{{ $key }}"
                rows="{{ $key === 'about' ? 7 : 3 }}"
            >{{ old($key, $profile->$key) }}</textarea>

        @endforeach

    </section>


    <!-- TOMBOL SIMPAN -->

    <div class="actions">

        <button type="submit">

            Simpan perubahan

        </button>

        <a href="{{ route('admin.dashboard') }}">

            Batal

        </a>

    </div>

</form>

@endsection