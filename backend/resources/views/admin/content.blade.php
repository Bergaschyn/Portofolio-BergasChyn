@extends('admin.layout')

@section('title', $title)

@section('content')

<style>

    .editor select {
        width: 100%;
        padding: 13px;
        border: 1px solid #b9b4aa;
        border-radius: 10px;
        font: inherit;
        background: white;
    }

    .editor .fields > div {
        min-width: 0;
    }

    .row button {
        font-size: 14px;
        padding: 8px 12px;
    }

    .row .delete {
        background: #a12722;
    }

    .row .delete:hover {
        background: #761b17;
    }

    .row form {
        margin: 0;
    }

    .editor .actions {
        flex-wrap: wrap;
    }

</style>


<!-- FORM TAMBAH DAN EDIT -->

<form
    class="editor"
    method="POST"
    enctype="multipart/form-data"
    action="{{ route('admin.save', [$section, $id]) }}"
>

    @csrf

    <section class="card">

        <h2>

            {{ $section === 'extras'
                ? $title
                : ($id ? 'Edit data' : 'Tambah data') }}

        </h2>

        <div class="fields">

            @foreach($fields as $key => [$label, $rule])

                @php

                    $value = $values[$key] ?? '';

                    $v = old(
                        $key,
                        is_array($value)
                            ? implode("\n", $value)
                            : $value
                    );

                    $required = str_starts_with(
                        $rule,
                        'required'
                    );

                @endphp

                <div>

                    <label for="{{ $key }}">

                        {{ $label }}

                        {{ $required ? '*' : '' }}

                    </label>


                    <!-- UPLOAD GAMBAR DAN CV -->

                    @if(in_array($key, ['image', 'cv']))

                        @if($value)

                            @if($key === 'cv')

                                <a href="{{ route('cv') }}">

                                    Unduh CV saat ini

                                </a>

                            @elseif(!str_starts_with($value, '/'))

                                <img
                                    class="avatar"
                                    src="{{ asset('storage/'.$value) }}"
                                    alt="Pratinjau"
                                >

                            @else

                                <small>
                                    {{ $value }}
                                </small>

                            @endif

                            <label>

                                <input
                                    type="checkbox"
                                    name="remove_{{ $key }}"
                                    value="1"
                                >

                                Hapus file

                            </label>

                        @endif

                        <input
                            type="file"
                            id="{{ $key }}"
                            name="{{ $key }}"
                            accept="{{ $key === 'cv'
                                ? '.pdf'
                                : '.jpg,.jpeg,.png,.webp' }}"
                        >

                        <small>
                            Maksimal 2 MB. File ini bersifat publik.
                        </small>


                    <!-- CHECKBOX -->

                    @elseif(str_contains($rule, 'boolean'))

                        <input
                            type="hidden"
                            name="{{ $key }}"
                            value="0"
                        >

                        <input
                            type="checkbox"
                            id="{{ $key }}"
                            name="{{ $key }}"
                            value="1"
                            @checked($v)
                        >


                    <!-- DROPDOWN -->

                    @elseif(
                        $key === 'project_category_id'
                        || str_contains($rule, '|in:')
                    )

                        <select
                            name="{{ $key }}"
                            id="{{ $key }}"
                            @required($required)
                        >

                            <option value="">

                                Pilih {{ $label }}

                            </option>


                            @if($key === 'project_category_id')

                                @foreach($categories as $cid => $name)

                                    <option
                                        value="{{ $cid }}"
                                        @selected($v == $cid)
                                    >

                                        {{ $name }}

                                    </option>

                                @endforeach

                            @else

                                @foreach(
                                    explode(',', str($rule)->after('|in:'))
                                    as $option
                                )

                                    <option @selected($v === $option)>

                                        {{ $option }}

                                    </option>

                                @endforeach

                            @endif

                        </select>


                    <!-- TEXTAREA -->

                    @elseif(str_contains($rule, 'max:6000'))

                        <textarea
                            id="{{ $key }}"
                            name="{{ $key }}"
                            rows="4"
                        >{{ $v }}</textarea>

                        @if(!in_array($key, [
                            'description',
                            'projectNote'
                        ]))

                            <small>
                                Satu item per baris
                            </small>

                        @endif


                    <!-- INPUT TEXT, URL DAN NUMBER -->

                    @else

                        <input
                            id="{{ $key }}"
                            name="{{ $key }}"
                            value="{{ $v }}"

                            type="{{ str_contains($rule, 'integer')
                                ? 'number'
                                : (str_contains($rule, 'url:')
                                    ? 'url'
                                    : 'text') }}"

                            @required($required)
                        >

                    @endif

                </div>

            @endforeach

        </div>

    </section>


    <!-- TOMBOL SIMPAN -->

    <div class="actions">

        <button type="submit">

            Simpan

        </button>

        @if($id)

            <a href="{{ route('admin.content', $section) }}">

                Batal

            </a>

        @endif

    </div>

</form>


<!-- DAFTAR DATA -->

@if($section !== 'extras')

    <h2>
        Daftar {{ $title }}
    </h2>

    <div class="card">

        @forelse($rows as $row)

            @php($args = [$section, $row->id])

            <div class="row">
@if($section === 'organizations' && $row->image)
    <a
        href="{{ asset('storage/'.$row->image) }}"
        target="_blank"
        rel="noopener noreferrer"
        title="Lihat sertifikat"
    >
        <img
            src="{{ asset('storage/'.$row->image) }}"
            alt="Sertifikat {{ $row->name }}"
            loading="lazy"
            style="
                display: block;
                width: 96px;
                height: 68px;
                object-fit: contain;
                background: #ffffff;
                border: 1px solid #d8dce0;
                border-radius: 8px;
                padding: 3px;
            "
        >
    </a>
@endif
                <code>
                    {{ $row->sort_order }}
                </code>

                <div>

                    {{ $row->{array_key_first($fields)} }}

                    {{ $row->code ?? '' }}

                    <small>

                        {{ $row->is_active
                            ? 'Aktif'
                            : 'Nonaktif' }}

                    </small>

                </div>


                <!-- EDIT -->

                <a href="{{ route('admin.content', $args) }}">

                    Edit

                </a>


                <!-- AKTIF DAN NONAKTIF -->

                <form
                    method="POST"
                    action="{{ route('admin.toggle', $args) }}"
                >

                    @csrf

                    @method('PATCH')

                    <button type="submit">

                        {{ $row->is_active
                            ? 'Nonaktifkan'
                            : 'Aktifkan' }}

                    </button>

                </form>


                <!-- HAPUS -->

                <form
                    method="POST"
                    action="{{ route('admin.destroy', $args) }}"
                    onsubmit="return confirm('Hapus data ini secara permanen?')"
                >

                    @csrf

                    @method('DELETE')

                    <button
                        type="submit"
                        class="delete"
                    >

                        Hapus

                    </button>

                </form>

            </div>

        @empty

            <p>
                Belum ada data.
            </p>

        @endforelse

    </div>

@endif

@endsection