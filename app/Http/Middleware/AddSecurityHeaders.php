<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * En-têtes de sécurité ajoutés à toutes les réponses web.
 */
class AddSecurityHeaders
{
    /**
     * @var array<string, string>
     */
    private const HEADERS = [
        // Le navigateur respecte le type annoncé (pas de « sniffing » d'un fichier envoyé).
        'X-Content-Type-Options' => 'nosniff',
        // Le site ne peut pas être affiché dans une iframe d'un autre domaine (clickjacking).
        'X-Frame-Options' => 'SAMEORIGIN',
        'Referrer-Policy' => 'strict-origin-when-cross-origin',
        'Permissions-Policy' => 'camera=(), microphone=(), geolocation=(), payment=()',
    ];

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        foreach (self::HEADERS as $name => $value) {
            $response->headers->set($name, $value, replace: false);
        }

        if ($request->isSecure()) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000', replace: false);
        }

        return $response;
    }
}
