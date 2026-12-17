@extends('admin.layout')

@section('title', 'Dashboard')

@section('content')


{{-- ===================================== --}}
{{-- BANNER PROFIL --}}
{{-- ===================================== --}}


<section class="hero">

    <div class="identity">

        @if($profile?->photo)

            <img
                class="face"
                src="{{ asset('storage/'.$profile->photo) }}"
                alt="Foto profil"
            >

        @else

            <b class="face">

                {{ mb_strtoupper(
                    mb_substr(
                        $profile?->name ?? 'P',
                        0,
                        1
                    )
                ) }}

            </b>

        @endif


        <div>

            <div class="eyebrow">

                Ringkasan portofolio

            </div>

            <h2>

                {{ $profile?->name ?? 'Profil belum diisi' }}

            </h2>

            <p>

                {{ $profile?->role }}

            </p>

        </div>

    </div>

</section>


{{-- ===================================== --}}
{{-- STATISTIK --}}
{{-- ===================================== --}}


<div class="metrics">

    @foreach([

        'Proyek' => 'projects',

        'Kategori' => 'categories',

        'Keahlian' => 'skills',

        'Pengalaman' => 'experiences'

    ] as $label => $key)

        <a
            class="card metric"
            href="{{ route('admin.content', $key) }}"
        >

            <i>

                <svg aria-hidden="true">

                    <use href="#ic-{{ $key }}"/>

                </svg>

            </i>


            <span>

                {{ $label }}

                <strong>

                    {{ $stats[$label] ?? 0 }}

                </strong>

            </span>

        </a>

    @endforeach

</div>


{{-- PESAN MASUK --}}

@include('admin.pesan')

{{-- ===================================== --}}
{{-- HEADER PROJECT --}}
{{-- ===================================== --}}

<div class="between">

    <h2>

        Proyek per kategori

    </h2>


    <a
        class="btn"
        href="{{ route('admin.content', 'projects') }}"
    >

        + Tambah proyek

    </a>

</div>


{{-- ===================================== --}}
{{-- DAFTAR PROJECT --}}
{{-- ===================================== --}}


@forelse($categories as $category)

    <details
        class="card"

        @if($loop->first)
            open
        @endif
    >

        <summary>

            {{ $category->name }}

            <small>

                {{ $category->projects->count() }}
                proyek

            </small>

        </summary>


        @forelse($category->projects as $project)

            @php

                $live =
                    $category->is_active
                    && $project->is_active;

            @endphp


            <div class="project">

                {{-- KODE PROJECT --}}

                <code>

                    {{ $project->code }}

                </code>


                {{-- JUDUL PROJECT --}}

                <span>

                    {{ $project->title }}

                </span>


                {{-- STATUS PROJECT --}}

                <span
                    class="badge {{ $live ? 'live' : '' }}"
                >

                    {{ $live ? 'Aktif' : 'Nonaktif' }}

                </span>


                {{-- TOMBOL EDIT --}}

                <a
                    class="edit"

                    href="{{ route(
                        'admin.content',
                        ['projects', $project->id]
                    ) }}"

                    aria-label="Edit {{ $project->title }}"

                    title="Edit proyek"
                >

                    <svg aria-hidden="true">

                        <use href="#ic-edit"/>

                    </svg>

                </a>

            </div>

        @empty

            <p style="padding-bottom:18px">

                Belum ada proyek dalam kategori ini.

            </p>

        @endforelse

    </details>

@empty

    <a
        class="btn light"
        href="{{ route('admin.content','categories') }}"
    >

        Buat kategori pertama

    </a>

@endforelse

@endsection