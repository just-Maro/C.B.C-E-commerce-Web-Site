<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Verify OTP</title>
    <link href="{{ asset('customer/css/style.css') }}" rel="stylesheet" />
    <link href="{{ asset('customer/css/bootstrap.min.css') }}" rel="stylesheet" />
</head>

<body class="bg-gray-900 flex align-items-center justify-content-center min-h-screen text-black m-5">
    <div class="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div class="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <h2 class="text-2xl pt-4 font-bold text-center text-black">Verify Your Email</h2>
            <p class="text-center mb-6">Enter the OTP sent to your email to complete
                registration</p>

            @if (session('error'))
                <div class="p-3 text-red-700 bg-red-500 rounded text-center mb-4">
                    {{ session('error') }}
                </div>
            @endif

            <div class="d-flex justify-content-center align-items-center ">
                <form method="POST" action="{{ route('verify.otp.submit') }}" class="mb-5">
                    @csrf
                    <div class="mb-5">
                        <div class="w-full max-w-xs">
                            <flux:input name="otp" type="text" :label="__('OTP Code')"
                                placeholder="Enter your OTP" required />
                        </div>
                    </div>

                    <div class="text-center">
                        <flux:button type="submit" variant="primary" class="w-full max-w-xs">
                            Verify OTP
                        </flux:button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</body>

</html>
