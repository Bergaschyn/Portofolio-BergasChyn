<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminOnly
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user()) {
            return to_route('admin.login');
        }

        abort_unless(
            (int) $request->user()->is_admin === 1,
            403
        );

        $response = $next($request);

        $response->headers->set(
            'Cache-Control',
            'private, no-store'
        );

        $response->headers->set(
            'X-Robots-Tag',
            'noindex, nofollow'
        );

        return $response;
    }
}