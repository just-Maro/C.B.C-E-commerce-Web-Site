@extends('admin.main')
@section('title', 'home')

@section('body')

    <div class="row bg-gray-300">
        <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
            <div class="card">
                <div class="card-body">
                    <div class="row">
                        <div class="col-9">
                            <div class="d-flex align-items-center align-self-start">
                                <h3 class="mb-2.5">{{ $totalOrders }}</h3>
                            </div>
                        </div>
                    </div>
                    <h6 class="text-white font-weight-normal">Total Orders</h6>
                </div>
            </div>
        </div>
        <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
            <div class="card">
                <div class="card-body">
                    <div class="row">
                        <div class="col-9">
                            <div class="d-flex align-items-center align-self-start">
                                <h3 class="mb-2.5">{{ $totalSales }} EG</h3>
                            </div>
                        </div>
                    </div>
                    <h6 class="text-white font-weight-normal">Total Sales</h6>
                </div>
            </div>
        </div>
        <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
            <div class="card">
                <div class="card-body">
                    <div class="row">
                        <div class="col-9">
                            <div class="d-flex align-items-center align-self-start">
                                <h3 class="mb-2.5">{{ $monthlyIncome }} EG</h3>
                            </div>
                        </div>
                    </div>
                    <h6 class="text-white font-weight-normal">Monthly Income</h6>
                </div>
            </div>
        </div>
        <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
            <div class="card">
                <div class="card-body">
                    <div class="row">
                        <div class="col-9">
                            <div class="d-flex align-items-center align-self-start">
                                <h3 class="mb-2.5">{{ $expenses }} EG</h3>
                            </div>
                        </div>
                    </div>
                    <h6 class="text-white font-weight-normal">Expense current</h6>
                </div>
            </div>
        </div>
    </div>

@endsection
