{{-- =====================================
     STYLE PESAN MASUK
===================================== --}}

<style>

    #pesan-masuk {
        margin-bottom: 28px;
        overflow-wrap: anywhere;
    }

    #pesan-masuk form {
        margin: 0;
    }


    /* TOMBOL HAPUS */

    #pesan-masuk .hapus {

        background: #fff3f2;
        color: #ae2828;

        border: 1px solid #fad4d2;

        padding: 7px 12px;

        font-size: 13px;

        border-radius: 9px;

        cursor: pointer;

        transition: all 0.2s ease;

    }

    #pesan-masuk .hapus:hover {

        background: #dc2626;

        color: #ffffff;

        border-color: #dc2626;

    }


    /* BARIS PESAN */

    #pesan-masuk .baris {

        display: grid;

        grid-template-columns:
            minmax(0, 1fr) auto;

        gap: 12px;

        align-items: start;

        border-top: 1px solid #e9ebec;

    }

    #pesan-masuk .baris form {

        margin: 10px 0;

    }


    /* DETAIL PESAN */

    #pesan-masuk summary {

        padding: 16px 0;

        cursor: pointer;

    }

    #pesan-masuk .isi {

        white-space: pre-wrap;

        margin: 8px 0 16px;

        line-height: 1.7;

    }


    /* RESPONSIVE HP */

    @media(max-width: 600px) {

        #pesan-masuk summary small {

            display: block;

            width: fit-content;

            margin: 6px 0 0;

        }

    }

</style>


{{-- =====================================
     KOTAK PESAN MASUK
===================================== --}}

<section

    id="pesan-masuk"

    class="card"

    data-versi="{{ $pesanMasuk->total() }}-{{ $pesanMasuk->pluck('id')->implode('-') }}"

>


    {{-- NOTIFIKASI --}}

    @if(session('info_pesan'))

        <p
            class="notice"
            role="status"
        >

            {{ session('info_pesan') }}

        </p>

    @endif


    {{-- HEADER PESAN --}}

    <div
        class="between"
        style="margin-bottom:12px"
    >

        <h2>

            Pesan masuk

            <span class="badge live">

                {{ $pesanMasuk->total() }}

            </span>

        </h2>


        <div class="actions">


            {{-- MUAT TERBARU --}}

            <a href="{{ $pesanMasuk->url(1) }}">

                Muat terbaru ↻

            </a>


            {{-- HAPUS SEMUA PESAN --}}

            @if($pesanMasuk->isNotEmpty())

                @php

                    $batas = $pesanMasuk->onFirstPage()

                        ? $pesanMasuk->first()->id

                        : \Illuminate\Support\Facades\DB::table(
                            'contact_messages'
                        )->max('id');

                @endphp


                <form

                    method="POST"

                    action="{{ route('admin.pesan.destroyAll') }}"

                >

                    @csrf

                    @method('DELETE')


                    <input
                        type="hidden"
                        name="sampai_id"
                        value="{{ $batas }}"
                    >


                    <input
                        type="hidden"
                        name="konfirmasi"
                        value="0"
                    >


                    <button

                        type="button"

                        class="hapus"

                        onclick="
                            if (
                                confirm(
                                    'Hapus {{ $pesanMasuk->total() }} pesan di semua halaman? Tindakan ini tidak bisa dibatalkan.'
                                )
                            ) {

                                this.form.elements.konfirmasi.value = '1'

                                this.form.requestSubmit()

                            }
                        "

                    >

                        Hapus semua

                    </button>

                </form>

            @endif

        </div>

    </div>


    {{-- =====================================
         DAFTAR PESAN
    ===================================== --}}

    @forelse($pesanMasuk as $item)

        <div class="baris">


            {{-- INFORMASI PENGIRIM --}}

            <details>

                <summary>

                    {{ $item->nama }}

                    <small>

                        {{
                            \Carbon\Carbon::parse(
                                $item->created_at
                            )
                            ->timezone('Asia/Jakarta')
                            ->format('d/m/Y H:i')
                        }}

                        WIB

                    </small>

                </summary>


                {{-- EMAIL PENGIRIM --}}

                <a href="mailto:{{ $item->email }}">

                    {{ $item->email }}

                </a>


                {{-- ISI PESAN --}}

                <p class="isi">{{ $item->pesan }}</p>


            </details>


            {{-- TOMBOL HAPUS SATU PESAN --}}

            <form

                method="POST"

                action="{{ route('admin.pesan.destroy', $item->id) }}"

            >

                @csrf

                @method('DELETE')


                <input

                    type="hidden"

                    name="halaman_pesan"

                    value="{{ $pesanMasuk->currentPage() }}"

                >


                <button

                    type="button"

                    class="hapus"

                    aria-label="Hapus pesan dari {{ $item->nama }}"

                    onclick="
                        if (
                            confirm(
                                'Hapus pesan ini secara permanen?'
                            )
                        ) {

                            this.form.requestSubmit()

                        }
                    "

                >

                    Hapus

                </button>

            </form>


        </div>


    @empty


        {{-- JIKA BELUM ADA PESAN --}}

        <p>

            Belum ada pesan masuk.

        </p>


    @endforelse


    {{-- =====================================
         PAGINATION
    ===================================== --}}

    @if($pesanMasuk->hasPages())

        <nav

            class="actions"

            aria-label="Halaman pesan"

            style="margin-top:12px"

        >

            @if($pesanMasuk->previousPageUrl())

                <a

                    class="btn light"

                    href="{{ $pesanMasuk->previousPageUrl() }}"

                >

                    ← Lebih baru

                </a>

            @endif


            @if($pesanMasuk->nextPageUrl())

                <a

                    class="btn light"

                    href="{{ $pesanMasuk->nextPageUrl() }}"

                >

                    Lebih lama →

                </a>

            @endif

        </nav>

    @endif

</section>


{{-- =====================================
     REFRESH PESAN OTOMATIS
===================================== --}}

@if(
    $pesanMasuk->onFirstPage() &&
    !request()->boolean('hanya_pesan')
)

<script>

(() => {

    let loading = false


    async function refreshInbox() {

        const box = document.getElementById(
            'pesan-masuk'
        )


        if (

            loading ||

            document.hidden ||

            box.querySelector('details[open]')

        ) {

            return

        }


        loading = true


        try {

            const res = await fetch(

                '?hanya_pesan=1',

                {
                    cache: 'no-store'
                }

            )


            if (!res.ok || res.redirected) {

                return

            }


            const doc = new DOMParser()
                .parseFromString(

                    await res.text(),

                    'text/html'

                )


            const next = doc.getElementById(
                'pesan-masuk'
            )


            if (

                next &&

                next.dataset.versi !==
                box.dataset.versi &&

                !box.querySelector('details[open]')

            ) {

                box.replaceWith(next)

            }


        } catch {

            console.warn(
                'Pesan masuk belum dapat diperbarui.'
            )

        } finally {

            loading = false

        }

    }


    // REFRESH SETIAP 15 DETIK

    setInterval(
        refreshInbox,
        15000
    )


    document.addEventListener(
        'visibilitychange',
        refreshInbox
    )


})()

</script>

@endif