@include('admin.layouts.head')
<div class="container-scroller">

    @include('admin.layouts.sidebar')
    <div class="container-fluid page-body-wrapper">

        @include('admin.layouts.navbar')
        <div class="main-panel bg-slate-300">
            <div class="content-wrapper bg-slate-300">
                @include('admin.layouts.alert')
                @yield('body')
                @include('admin.layouts.footer')
