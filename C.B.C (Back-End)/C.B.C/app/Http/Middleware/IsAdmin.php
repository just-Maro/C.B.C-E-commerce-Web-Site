<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class IsAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */

    public function handle(Request $request, Closure $next)
    {
        $user = Auth::user();

        if (!Auth::check() || Auth::user()->role !== 'admin') {

            Auth::guard('web')->logout();   // 🔥 force web guard

            $request->session()->invalidate();
            $request->session()->regenerateToken();
            return redirect('/login?error=unauthorized')->with('error', 'Unauthorized access. Admins only.');
                }
        return $next($request);
    }
}
